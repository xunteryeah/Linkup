import { Hono } from "hono";
import type { Client } from "@sdk/server-types";
import { tables } from "@generated";
import { eq, desc, sql, and, inArray } from "drizzle-orm";

// Generate UUID
function generateId(): string {
  return crypto.randomUUID();
}

export async function createApp(
  edgespark: Client<typeof tables>
): Promise<Hono> {
  const app = new Hono();

  // ============================================
  // MEMBERS API
  // ============================================

  // Create member
  app.post("/api/members", async (c) => {
    const data = await c.req.json();
    console.log("[API] POST /api/members - creating member:", data);
    
    const member = await edgespark.db
      .insert(tables.members)
      .values({
        id: generateId(),
        displayName: data.displayName,
        avatarUrl: data.avatarUrl || null,
        bio: data.bio || null,
        status: data.status || "unknown",
        contactWechat: data.contactWechat || null,
      })
      .returning();
    
    console.log("[API] POST /api/members - success, id:", member[0].id);
    return c.json({ data: member[0] }, 201);
  });

  // Get member by ID
  app.get("/api/members/:id", async (c) => {
    const id = c.req.param("id");
    const result = await edgespark.db
      .select()
      .from(tables.members)
      .where(eq(tables.members.id, id));
    
    if (result.length === 0) {
      return c.json({ error: "Member not found" }, 404);
    }
    return c.json({ data: result[0] });
  });

  // Get member's projects
  app.get("/api/members/:id/projects", async (c) => {
    const memberId = c.req.param("id");
    
    const projectMembers = await edgespark.db
      .select()
      .from(tables.projectMembers)
      .where(eq(tables.projectMembers.memberId, memberId));
    
    const projectIds = projectMembers.map(pm => pm.projectId);
    
    if (projectIds.length === 0) {
      return c.json({ data: [] });
    }
    
    const projects = await edgespark.db
      .select()
      .from(tables.projects)
      .where(inArray(tables.projects.id, projectIds));
    
    return c.json({ data: projects });
  });

  // ============================================
  // HACKATHONS API
  // ============================================

  // Create hackathon
  app.post("/api/hackathons", async (c) => {
    const data = await c.req.json();
    console.log("[API] POST /api/hackathons - creating:", data);
    
    const hackathon = await edgespark.db
      .insert(tables.hackathons)
      .values({
        id: generateId(),
        name: data.name,
        location: data.location || null,
        startAt: data.startAt || null,
        endAt: data.endAt || null,
        description: data.description || null,
      })
      .returning();
    
    return c.json({ data: hackathon[0] }, 201);
  });

  // Get hackathon by ID
  app.get("/api/hackathons/:id", async (c) => {
    const id = c.req.param("id");
    const result = await edgespark.db
      .select()
      .from(tables.hackathons)
      .where(eq(tables.hackathons.id, id));
    
    if (result.length === 0) {
      return c.json({ error: "Hackathon not found" }, 404);
    }
    return c.json({ data: result[0] });
  });

  // Get hackathon's projects
  app.get("/api/hackathons/:id/projects", async (c) => {
    const hackathonId = c.req.param("id");
    const projects = await edgespark.db
      .select()
      .from(tables.projects)
      .where(eq(tables.projects.hackathonId, hackathonId))
      .orderBy(desc(tables.projects.scoreTotal));
    
    return c.json({ data: projects });
  });

  // ============================================
  // PROJECTS API
  // ============================================

  // Create project
  app.post("/api/projects", async (c) => {
    const data = await c.req.json();
    console.log("[API] POST /api/projects - creating:", data);
    
    const project = await edgespark.db
      .insert(tables.projects)
      .values({
        id: generateId(),
        hackathonId: data.hackathonId,
        title: data.title,
        coverUrl: data.coverUrl || null,
        summary: data.summary || null,
        problem: data.problem || null,
        solution: data.solution || null,
        targetUsers: data.targetUsers || null,
        stage: data.stage || "idea",
        repoUrl: data.repoUrl || null,
        demoUrl: data.demoUrl || null,
        slidesUrl: data.slidesUrl || null,
      })
      .returning();
    
    return c.json({ data: project[0] }, 201);
  });

  // Get project by ID
  app.get("/api/projects/:id", async (c) => {
    const id = c.req.param("id");
    const result = await edgespark.db
      .select()
      .from(tables.projects)
      .where(eq(tables.projects.id, id));
    
    if (result.length === 0) {
      return c.json({ error: "Project not found" }, 404);
    }
    return c.json({ data: result[0] });
  });

  // Update project
  app.patch("/api/projects/:id", async (c) => {
    const id = c.req.param("id");
    const data = await c.req.json();
    
    const updated = await edgespark.db
      .update(tables.projects)
      .set({
        ...data,
        updatedAt: Date.now(),
      })
      .where(eq(tables.projects.id, id))
      .returning();
    
    if (updated.length === 0) {
      return c.json({ error: "Project not found" }, 404);
    }
    return c.json({ data: updated[0] });
  });

  // Get project members
  app.get("/api/projects/:id/members", async (c) => {
    const projectId = c.req.param("id");
    
    const projectMembers = await edgespark.db
      .select()
      .from(tables.projectMembers)
      .where(eq(tables.projectMembers.projectId, projectId));
    
    const memberIds = projectMembers.map(pm => pm.memberId);
    
    if (memberIds.length === 0) {
      return c.json({ data: [] });
    }
    
    const members = await edgespark.db
      .select()
      .from(tables.members)
      .where(inArray(tables.members.id, memberIds));
    
    // Combine member info with role info
    const result = projectMembers.map(pm => {
      const member = members.find(m => m.id === pm.memberId);
      return {
        ...member,
        role: pm.role,
        responsibilities: pm.responsibilities,
        isLead: pm.isLead,
        joinedAt: pm.joinedAt,
      };
    });
    
    return c.json({ data: result });
  });

  // Add member to project
  app.post("/api/projects/:id/members", async (c) => {
    const projectId = c.req.param("id");
    const data = await c.req.json();
    
    const pm = await edgespark.db
      .insert(tables.projectMembers)
      .values({
        id: generateId(),
        projectId,
        memberId: data.memberId,
        role: data.role || null,
        responsibilities: data.responsibilities || null,
        isLead: data.isLead ? 1 : 0,
      })
      .returning();
    
    return c.json({ data: pm[0] }, 201);
  });

  // ============================================
  // TAGS API
  // ============================================

  // Create tag
  app.post("/api/tags", async (c) => {
    const data = await c.req.json();
    
    const tag = await edgespark.db
      .insert(tables.tags)
      .values({
        id: generateId(),
        name: data.name,
        type: data.type || "domain",
      })
      .returning();
    
    return c.json({ data: tag[0] }, 201);
  });

  // Get tags by type
  app.get("/api/tags", async (c) => {
    const type = c.req.query("type");
    
    let query = edgespark.db.select().from(tables.tags);
    
    if (type) {
      query = query.where(eq(tables.tags.type, type)) as typeof query;
    }
    
    const tags = await query;
    return c.json({ data: tags });
  });

  // Bind tags to entity
  app.post("/api/entity-tags", async (c) => {
    const data = await c.req.json();
    const { entityType, entityId, tagIds } = data;
    
    const results = [];
    for (const tagId of tagIds) {
      try {
        const et = await edgespark.db
          .insert(tables.entityTags)
          .values({
            id: generateId(),
            entityType,
            entityId,
            tagId,
            weight: 1,
          })
          .returning();
        results.push(et[0]);
      } catch {
        // Ignore duplicate entries
      }
    }
    
    return c.json({ data: results }, 201);
  });

  // ============================================
  // VOTES API
  // ============================================

  // Vote for project
  app.post("/api/projects/:id/vote", async (c) => {
    const projectId = c.req.param("id");
    const data = await c.req.json();
    const { voterMemberId, vote } = data;
    
    console.log("[API] POST /api/projects/:id/vote -", { projectId, voterMemberId, vote });
    
    // Check for existing vote
    const existingVote = await edgespark.db
      .select()
      .from(tables.projectVotes)
      .where(
        and(
          eq(tables.projectVotes.projectId, projectId),
          eq(tables.projectVotes.voterMemberId, voterMemberId)
        )
      );
    
    const oldVote = existingVote.length > 0 ? existingVote[0].vote : 0;
    const delta = vote - oldVote;
    
    if (existingVote.length > 0) {
      // Update existing vote
      await edgespark.db
        .update(tables.projectVotes)
        .set({
          vote,
          updatedAt: Date.now(),
        })
        .where(eq(tables.projectVotes.id, existingVote[0].id));
    } else {
      // Create new vote
      await edgespark.db
        .insert(tables.projectVotes)
        .values({
          id: generateId(),
          projectId,
          voterMemberId,
          vote,
        });
    }
    
    // Update project score
    const project = await edgespark.db
      .select()
      .from(tables.projects)
      .where(eq(tables.projects.id, projectId));
    
    if (project.length > 0) {
      const newScoreTotal = project[0].scoreTotal + delta;
      let newLikeCount = project[0].likeCount;
      let newDislikeCount = project[0].dislikeCount;
      
      // Update like/dislike counts
      if (oldVote === 1) newLikeCount--;
      if (oldVote === -1) newDislikeCount--;
      if (vote === 1) newLikeCount++;
      if (vote === -1) newDislikeCount++;
      
      await edgespark.db
        .update(tables.projects)
        .set({
          scoreTotal: newScoreTotal,
          likeCount: newLikeCount,
          dislikeCount: newDislikeCount,
          updatedAt: Date.now(),
        })
        .where(eq(tables.projects.id, projectId));
    }
    
    return c.json({ success: true, delta });
  });

  // ============================================
  // RANKING API
  // ============================================

  // Get project rankings
  app.get("/api/rank/projects", async (c) => {
    const scope = c.req.query("scope") || "global";
    const hackathonId = c.req.query("id");
    const limit = parseInt(c.req.query("limit") || "50");
    const offset = parseInt(c.req.query("offset") || "0");
    
    let query = edgespark.db
      .select()
      .from(tables.projects)
      .orderBy(desc(tables.projects.scoreTotal), desc(tables.projects.createdAt))
      .limit(limit)
      .offset(offset);
    
    if (scope === "hackathon" && hackathonId) {
      query = query.where(eq(tables.projects.hackathonId, hackathonId)) as typeof query;
    }
    
    const projects = await query;
    return c.json({ data: projects });
  });

  // ============================================
  // RECOMMENDATIONS API
  // ============================================

  // Get similar projects (based on shared tags)
  app.get("/api/projects/:id/similar", async (c) => {
    const projectId = c.req.param("id");
    const limit = parseInt(c.req.query("limit") || "20");
    
    // Get tags for current project
    const projectTags = await edgespark.db
      .select()
      .from(tables.entityTags)
      .where(
        and(
          eq(tables.entityTags.entityType, "project"),
          eq(tables.entityTags.entityId, projectId)
        )
      );
    
    if (projectTags.length === 0) {
      // No tags, return top projects instead
      const topProjects = await edgespark.db
        .select()
        .from(tables.projects)
        .where(sql`${tables.projects.id} != ${projectId}`)
        .orderBy(desc(tables.projects.scoreTotal))
        .limit(limit);
      return c.json({ data: topProjects });
    }
    
    const tagIds = projectTags.map(t => t.tagId);
    
    // Find other projects with these tags
    const candidateTags = await edgespark.db
      .select()
      .from(tables.entityTags)
      .where(
        and(
          eq(tables.entityTags.entityType, "project"),
          sql`${tables.entityTags.entityId} != ${projectId}`,
          inArray(tables.entityTags.tagId, tagIds)
        )
      );
    
    // Count common tags per project
    const tagCounts: Record<string, number> = {};
    for (const ct of candidateTags) {
      tagCounts[ct.entityId] = (tagCounts[ct.entityId] || 0) + 1;
    }
    
    // Sort by common tags count
    const sortedProjectIds = Object.entries(tagCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, limit)
      .map(([id]) => id);
    
    if (sortedProjectIds.length === 0) {
      return c.json({ data: [] });
    }
    
    // Get project details
    const similarProjects = await edgespark.db
      .select()
      .from(tables.projects)
      .where(inArray(tables.projects.id, sortedProjectIds));
    
    // Sort by common tags count (maintain order)
    const result = sortedProjectIds.map(id => {
      const project = similarProjects.find(p => p.id === id);
      return {
        ...project,
        commonTags: tagCounts[id],
      };
    });
    
    return c.json({ data: result });
  });

  // List all hackathons
  app.get("/api/hackathons", async (c) => {
    const hackathons = await edgespark.db
      .select()
      .from(tables.hackathons)
      .orderBy(desc(tables.hackathons.startAt));
    
    return c.json({ data: hackathons });
  });

  // List all members
  app.get("/api/members", async (c) => {
    const members = await edgespark.db
      .select()
      .from(tables.members)
      .orderBy(desc(tables.members.createdAt));
    
    return c.json({ data: members });
  });

  // List all projects
  app.get("/api/projects", async (c) => {
    const projects = await edgespark.db
      .select()
      .from(tables.projects)
      .orderBy(desc(tables.projects.createdAt));
    
    return c.json({ data: projects });
  });

  // ============================================
  // SPONSORS API
  // ============================================

  // Create sponsor
  app.post("/api/sponsors", async (c) => {
    const data = await c.req.json();
    console.log("[API] POST /api/sponsors - creating:", data);
    
    const sponsor = await edgespark.db
      .insert(tables.sponsors)
      .values({
        id: generateId(),
        name: data.name,
        logoUrl: data.logoUrl || null,
        websiteUrl: data.websiteUrl || null,
        description: data.description || null,
        tier: data.tier || "silver",
        contactEmail: data.contactEmail || null,
      })
      .returning();
    
    return c.json({ data: sponsor[0] }, 201);
  });

  // List all sponsors
  app.get("/api/sponsors", async (c) => {
    const tier = c.req.query("tier");
    
    let query = edgespark.db.select().from(tables.sponsors);
    if (tier) {
      query = query.where(eq(tables.sponsors.tier, tier)) as typeof query;
    }
    
    const sponsors = await query.orderBy(desc(tables.sponsors.createdAt));
    return c.json({ data: sponsors });
  });

  // Get sponsor by ID
  app.get("/api/sponsors/:id", async (c) => {
    const id = c.req.param("id");
    const result = await edgespark.db
      .select()
      .from(tables.sponsors)
      .where(eq(tables.sponsors.id, id));
    
    if (result.length === 0) {
      return c.json({ error: "Sponsor not found" }, 404);
    }
    return c.json({ data: result[0] });
  });

  // Get sponsor's bounties
  app.get("/api/sponsors/:id/bounties", async (c) => {
    const sponsorId = c.req.param("id");
    const bounties = await edgespark.db
      .select()
      .from(tables.bounties)
      .where(eq(tables.bounties.sponsorId, sponsorId))
      .orderBy(desc(tables.bounties.createdAt));
    
    return c.json({ data: bounties });
  });

  // ============================================
  // HACKATHON SPONSORS API
  // ============================================

  // Add sponsor to hackathon
  app.post("/api/hackathons/:id/sponsors", async (c) => {
    const hackathonId = c.req.param("id");
    const data = await c.req.json();
    console.log("[API] POST /api/hackathons/:id/sponsors -", { hackathonId, ...data });
    
    const hs = await edgespark.db
      .insert(tables.hackathonSponsors)
      .values({
        id: generateId(),
        hackathonId,
        sponsorId: data.sponsorId,
        tier: data.tier || "silver",
        amount: data.amount || null,
        benefits: data.benefits || null,
      })
      .returning();
    
    return c.json({ data: hs[0] }, 201);
  });

  // Get hackathon's sponsors
  app.get("/api/hackathons/:id/sponsors", async (c) => {
    const hackathonId = c.req.param("id");
    
    const hackathonSponsors = await edgespark.db
      .select()
      .from(tables.hackathonSponsors)
      .where(eq(tables.hackathonSponsors.hackathonId, hackathonId));
    
    const sponsorIds = hackathonSponsors.map(hs => hs.sponsorId);
    
    if (sponsorIds.length === 0) {
      return c.json({ data: [] });
    }
    
    const sponsors = await edgespark.db
      .select()
      .from(tables.sponsors)
      .where(inArray(tables.sponsors.id, sponsorIds));
    
    // Combine sponsor info with tier
    const result = hackathonSponsors.map(hs => {
      const sponsor = sponsors.find(s => s.id === hs.sponsorId);
      return {
        ...sponsor,
        hackathonTier: hs.tier,
        amount: hs.amount,
        benefits: hs.benefits,
      };
    });
    
    // Sort by tier priority: platinum > gold > silver > bronze
    const tierOrder: Record<string, number> = { platinum: 0, gold: 1, silver: 2, bronze: 3 };
    result.sort((a, b) => (tierOrder[a.hackathonTier] || 99) - (tierOrder[b.hackathonTier] || 99));
    
    return c.json({ data: result });
  });

  // ============================================
  // BOUNTIES API (企业悬赏令)
  // ============================================

  // Create bounty
  app.post("/api/bounties", async (c) => {
    const data = await c.req.json();
    console.log("[API] POST /api/bounties - creating:", data);
    
    const bounty = await edgespark.db
      .insert(tables.bounties)
      .values({
        id: generateId(),
        sponsorId: data.sponsorId,
        hackathonId: data.hackathonId || null,
        title: data.title,
        description: data.description || null,
        requirements: data.requirements || null,
        prizeAmount: data.prizeAmount || 0,
        prizeDescription: data.prizeDescription || null,
        difficulty: data.difficulty || "medium",
        status: data.status || "open",
        deadlineAt: data.deadlineAt || null,
        maxTeams: data.maxTeams || null,
      })
      .returning();
    
    return c.json({ data: bounty[0] }, 201);
  });

  // List all bounties (with filters)
  app.get("/api/bounties", async (c) => {
    const status = c.req.query("status");
    const hackathonId = c.req.query("hackathonId");
    const sponsorId = c.req.query("sponsorId");
    
    let conditions = [];
    if (status) conditions.push(eq(tables.bounties.status, status));
    if (hackathonId) conditions.push(eq(tables.bounties.hackathonId, hackathonId));
    if (sponsorId) conditions.push(eq(tables.bounties.sponsorId, sponsorId));
    
    let query = edgespark.db.select().from(tables.bounties);
    if (conditions.length > 0) {
      query = query.where(conditions.length === 1 ? conditions[0] : and(...conditions)) as typeof query;
    }
    
    const bounties = await query.orderBy(desc(tables.bounties.createdAt));
    return c.json({ data: bounties });
  });

  // Get bounty by ID with sponsor info
  app.get("/api/bounties/:id", async (c) => {
    const id = c.req.param("id");
    const result = await edgespark.db
      .select()
      .from(tables.bounties)
      .where(eq(tables.bounties.id, id));
    
    if (result.length === 0) {
      return c.json({ error: "Bounty not found" }, 404);
    }
    
    // Get sponsor info
    const sponsor = await edgespark.db
      .select()
      .from(tables.sponsors)
      .where(eq(tables.sponsors.id, result[0].sponsorId));
    
    return c.json({ 
      data: {
        ...result[0],
        sponsor: sponsor[0] || null,
      }
    });
  });

  // Update bounty
  app.patch("/api/bounties/:id", async (c) => {
    const id = c.req.param("id");
    const data = await c.req.json();
    
    const updated = await edgespark.db
      .update(tables.bounties)
      .set({
        ...data,
        updatedAt: Date.now(),
      })
      .where(eq(tables.bounties.id, id))
      .returning();
    
    if (updated.length === 0) {
      return c.json({ error: "Bounty not found" }, 404);
    }
    return c.json({ data: updated[0] });
  });

  // Get bounty submissions
  app.get("/api/bounties/:id/submissions", async (c) => {
    const bountyId = c.req.param("id");
    
    const submissions = await edgespark.db
      .select()
      .from(tables.bountySubmissions)
      .where(eq(tables.bountySubmissions.bountyId, bountyId))
      .orderBy(desc(tables.bountySubmissions.submittedAt));
    
    // Get project details for each submission
    const projectIds = submissions.map(s => s.projectId);
    if (projectIds.length === 0) {
      return c.json({ data: [] });
    }
    
    const projects = await edgespark.db
      .select()
      .from(tables.projects)
      .where(inArray(tables.projects.id, projectIds));
    
    const result = submissions.map(s => ({
      ...s,
      project: projects.find(p => p.id === s.projectId) || null,
    }));
    
    return c.json({ data: result });
  });

  // Submit project to bounty
  app.post("/api/bounties/:id/submissions", async (c) => {
    const bountyId = c.req.param("id");
    const data = await c.req.json();
    console.log("[API] POST /api/bounties/:id/submissions -", { bountyId, ...data });
    
    // Check if bounty exists and is open
    const bounty = await edgespark.db
      .select()
      .from(tables.bounties)
      .where(eq(tables.bounties.id, bountyId));
    
    if (bounty.length === 0) {
      return c.json({ error: "Bounty not found" }, 404);
    }
    
    if (bounty[0].status !== "open") {
      return c.json({ error: "Bounty is not accepting submissions" }, 400);
    }
    
    // Check max teams limit
    if (bounty[0].maxTeams && bounty[0].currentTeams >= bounty[0].maxTeams) {
      return c.json({ error: "Bounty has reached maximum teams" }, 400);
    }
    
    const submission = await edgespark.db
      .insert(tables.bountySubmissions)
      .values({
        id: generateId(),
        bountyId,
        projectId: data.projectId,
        submissionNote: data.submissionNote || null,
        status: "submitted",
      })
      .returning();
    
    // Update bounty team count
    await edgespark.db
      .update(tables.bounties)
      .set({
        currentTeams: bounty[0].currentTeams + 1,
        updatedAt: Date.now(),
      })
      .where(eq(tables.bounties.id, bountyId));
    
    return c.json({ data: submission[0] }, 201);
  });

  // Review submission (for sponsors)
  app.patch("/api/submissions/:id/review", async (c) => {
    const id = c.req.param("id");
    const data = await c.req.json();
    
    const updated = await edgespark.db
      .update(tables.bountySubmissions)
      .set({
        status: data.status || "reviewed",
        score: data.score || null,
        feedback: data.feedback || null,
        reviewedAt: Date.now(),
      })
      .where(eq(tables.bountySubmissions.id, id))
      .returning();
    
    if (updated.length === 0) {
      return c.json({ error: "Submission not found" }, 404);
    }
    return c.json({ data: updated[0] });
  });

  // Get hackathon's bounties
  app.get("/api/hackathons/:id/bounties", async (c) => {
    const hackathonId = c.req.param("id");
    
    const bounties = await edgespark.db
      .select()
      .from(tables.bounties)
      .where(eq(tables.bounties.hackathonId, hackathonId))
      .orderBy(desc(tables.bounties.prizeAmount));
    
    // Get sponsor info for each bounty
    const sponsorIds = [...new Set(bounties.map(b => b.sponsorId))];
    if (sponsorIds.length === 0) {
      return c.json({ data: [] });
    }
    
    const sponsors = await edgespark.db
      .select()
      .from(tables.sponsors)
      .where(inArray(tables.sponsors.id, sponsorIds));
    
    const result = bounties.map(b => ({
      ...b,
      sponsor: sponsors.find(s => s.id === b.sponsorId) || null,
    }));
    
    return c.json({ data: result });
  });

  return app;
}
