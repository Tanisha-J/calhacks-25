import "dotenv/config";
import express from "express";
import cors from "cors";
import { supabaseAdmin } from "./supabaseClient.js";

const app = express();

app.use(cors({ origin: process.env.CLIENT_ORIGIN || "http://localhost:3000" }));
app.use(express.json());

/**
 * TEMP auth for hackathon:
 * Read the acting user from header `x-user-id`.
 * Later, replace with Supabase JWT verification middleware.
 */
function getUserId(req) {
  const id = req.header("x-user-id");
  if (!id) throw new Error("Missing x-user-id header");
  return id;
}

app.get("/health", (_req, res) => res.send("ok"));

// ---------- TASKS ----------
app.get("/tasks", async (req, res) => {
  try {
    const userId = getUserId(req);
    const status = req.query.status;

    let q = supabaseAdmin
      .from("tasks")
      .select("*")
      .eq("user_id", userId)
      .order("order_idx", { ascending: true })
      .order("created_at", { ascending: false });

    if (status) q = q.eq("status", status);

    const { data, error } = await q;
    if (error) throw error;
    res.json(data);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

app.post("/tasks", async (req, res) => {
  try {
    const userId = getUserId(req);
    const {
      title,
      description,
      due_at,
      priority = "medium",
      energy_required = "focus",
      order_idx = 0
    } = req.body;

    if (!title) throw new Error("title is required");

    const { data, error } = await supabaseAdmin
      .from("tasks")
      .insert([
        {
          user_id: userId,
          title,
          description,
          due_at,
          priority,
          energy_required,
          order_idx
        }
      ])
      .select()
      .single();

    if (error) throw error;
    res.status(201).json(data);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

app.patch("/tasks/:id", async (req, res) => {
  try {
    const userId = getUserId(req);
    const id = Number(req.params.id);
    const patch = req.body;

    const { data, error } = await supabaseAdmin
      .from("tasks")
      .update({ ...patch })
      .eq("id", id)
      .eq("user_id", userId)
      .select()
      .single();

    if (error) throw error;
    res.json(data);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

app.delete("/tasks/:id", async (req, res) => {
  try {
    const userId = getUserId(req);
    const id = Number(req.params.id);

    const { error } = await supabaseAdmin
      .from("tasks")
      .delete()
      .eq("id", id)
      .eq("user_id", userId);

    if (error) throw error;
    res.status(204).end();
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// ---------- MOODS ----------
app.get("/moods", async (req, res) => {
  try {
    const userId = getUserId(req);
    const { data, error } = await supabaseAdmin
      .from("moods")
      .select("*")
      .eq("user_id", userId)
      .order("captured_at", { ascending: false })
      .limit(50);

    if (error) throw error;
    res.json(data);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

app.post("/moods", async (req, res) => {
  try {
    const userId = getUserId(req);
    const { label, score, source = "self_report", notes } = req.body;
    if (!label) throw new Error("label is required");

    const { data, error } = await supabaseAdmin
      .from("moods")
      .insert([{ user_id: userId, label, score, source, notes }])
      .select()
      .single();

    if (error) throw error;
    res.status(201).json(data);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// ---------- BIOMETRICS ----------
app.get("/biometrics", async (req, res) => {
  try {
    const userId = getUserId(req);
    const since = req.query.since;

    let q = supabaseAdmin
      .from("biometric_snapshots")
      .select("*")
      .eq("user_id", userId)
      .order("captured_at", { ascending: false })
      .limit(100);

    if (since) q = q.gte("captured_at", since);

    const { data, error } = await q;
    if (error) throw error;
    res.json(data);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

app.post("/biometrics", async (req, res) => {
  try {
    const userId = getUserId(req);
    const { hr, hrv, steps, sleep_minutes, source = "mock" } = req.body;

    const { data, error } = await supabaseAdmin
      .from("biometric_snapshots")
      .insert([{ user_id: userId, hr, hrv, steps, sleep_minutes, source }])
      .select()
      .single();

    if (error) throw error;
    res.status(201).json(data);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

const port = process.env.PORT || 5050;
app.listen(port, () => {
  console.log(`✅ Server listening on http://localhost:${port}`);
});

