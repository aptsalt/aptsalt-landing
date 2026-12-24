"""
Generate comprehensive Excalidraw architecture diagrams for all 12 portfolio projects.
Each diagram includes:
  - Summary flow bar at top (compact pipeline overview)
  - Section boundaries (labeled regions grouping components)
  - Detail inside sections (real tech names, real metrics, data formats)
  - Evidence artifacts (dark code-block rectangles with actual configs/schemas)
  - 15-25+ elements per diagram
  - Larger canvas (~1600x800+)
"""

import json
import os

# Colors from the Excalidraw skill's color palette
C = {
    "primary_fill": "#3b82f6",
    "primary_stroke": "#1e3a5f",
    "secondary_fill": "#60a5fa",
    "secondary_stroke": "#1e3a5f",
    "tertiary_fill": "#93c5fd",
    "tertiary_stroke": "#1e3a5f",
    "start_fill": "#fed7aa",
    "start_stroke": "#c2410c",
    "end_fill": "#a7f3d0",
    "end_stroke": "#047857",
    "decision_fill": "#fef3c7",
    "decision_stroke": "#b45309",
    "ai_fill": "#ddd6fe",
    "ai_stroke": "#6d28d9",
    "error_fill": "#fecaca",
    "error_stroke": "#b91c1c",
    "code_bg": "#1e293b",
    "code_text": "#22c55e",
    "title_color": "#1e40af",
    "subtitle_color": "#3b82f6",
    "body_color": "#64748b",
    "on_light": "#374151",
    "on_dark": "#ffffff",
    "line_color": "#64748b",
    "section_stroke": "#cbd5e1",
    "section_fill": "#f8fafc",
}

_seed = 1000


def seed():
    global _seed
    _seed += 1
    return _seed


def rect(id, x, y, w, h, fill, stroke, text_id=None, roundness=3):
    bound = [{"id": text_id, "type": "text"}] if text_id else []
    return {
        "type": "rectangle", "id": id,
        "x": x, "y": y, "width": w, "height": h,
        "strokeColor": stroke, "backgroundColor": fill,
        "fillStyle": "solid", "strokeWidth": 2, "strokeStyle": "solid",
        "roughness": 0, "opacity": 100, "angle": 0,
        "seed": seed(), "version": 1, "versionNonce": seed(),
        "isDeleted": False, "groupIds": [], "boundElements": bound,
        "link": None, "locked": False,
        "roundness": {"type": roundness},
    }


def text(id, x, y, w, h, txt, font_size=14, color="#374151",
         container_id=None, align="center", valign="middle", font_family=3):
    return {
        "type": "text", "id": id,
        "x": x, "y": y, "width": w, "height": h,
        "text": txt, "originalText": txt,
        "fontSize": font_size, "fontFamily": font_family,
        "textAlign": align,
        "verticalAlign": valign if container_id else "top",
        "strokeColor": color, "backgroundColor": "transparent",
        "fillStyle": "solid", "strokeWidth": 1, "strokeStyle": "solid",
        "roughness": 0, "opacity": 100, "angle": 0,
        "seed": seed(), "version": 1, "versionNonce": seed(),
        "isDeleted": False, "groupIds": [], "boundElements": None,
        "link": None, "locked": False,
        "containerId": container_id, "lineHeight": 1.25,
    }


def arrow(id, x, y, points, stroke, start_id=None, end_id=None, dashed=False):
    return {
        "type": "arrow", "id": id,
        "x": x, "y": y,
        "width": abs(points[-1][0] - points[0][0]) if len(points) > 1 else 0,
        "height": abs(points[-1][1] - points[0][1]) if len(points) > 1 else 0,
        "strokeColor": stroke, "backgroundColor": "transparent",
        "fillStyle": "solid", "strokeWidth": 2,
        "strokeStyle": "dashed" if dashed else "solid",
        "roughness": 0, "opacity": 100, "angle": 0,
        "seed": seed(), "version": 1, "versionNonce": seed(),
        "isDeleted": False, "groupIds": [], "boundElements": None,
        "link": None, "locked": False,
        "points": points,
        "startBinding": {"elementId": start_id, "focus": 0, "gap": 4} if start_id else None,
        "endBinding": {"elementId": end_id, "focus": 0, "gap": 4} if end_id else None,
        "startArrowhead": None, "endArrowhead": "arrow",
    }


def diamond(id, x, y, w, h, fill, stroke, text_id=None):
    bound = [{"id": text_id, "type": "text"}] if text_id else []
    return {
        "type": "diamond", "id": id,
        "x": x, "y": y, "width": w, "height": h,
        "strokeColor": stroke, "backgroundColor": fill,
        "fillStyle": "solid", "strokeWidth": 2, "strokeStyle": "solid",
        "roughness": 0, "opacity": 100, "angle": 0,
        "seed": seed(), "version": 1, "versionNonce": seed(),
        "isDeleted": False, "groupIds": [], "boundElements": bound,
        "link": None, "locked": False,
    }


def section_boundary(id, x, y, w, h, label):
    """Dashed-border region with a label in the top-left corner."""
    tid = f"{id}_label"
    return [
        {
            "type": "rectangle", "id": id,
            "x": x, "y": y, "width": w, "height": h,
            "strokeColor": C["section_stroke"], "backgroundColor": C["section_fill"],
            "fillStyle": "solid", "strokeWidth": 1, "strokeStyle": "dashed",
            "roughness": 0, "opacity": 40, "angle": 0,
            "seed": seed(), "version": 1, "versionNonce": seed(),
            "isDeleted": False, "groupIds": [], "boundElements": [],
            "link": None, "locked": False,
            "roundness": {"type": 3},
        },
        text(tid, x + 10, y + 6, 200, 18, label, 11, C["body_color"], align="left"),
    ]


def code_block(id, x, y, w, h, code_text):
    """Dark rectangle with monospace green text — evidence artifact."""
    tid = f"{id}_code"
    return [
        rect(id, x, y, w, h, C["code_bg"], C["code_bg"], tid, roundness=3),
        text(tid, x + 8, y + 4, w - 16, h - 8, code_text, 10, C["code_text"],
             container_id=id, align="left", valign="middle", font_family=3),
    ]


def summary_bar(id, x, y, w, h, txt):
    """Compact summary flow bar at top of diagram."""
    tid = f"{id}_text"
    return [
        rect(id, x, y, w, h, "#eff6ff", "#93c5fd", tid),
        text(tid, x + 8, y + 2, w - 16, h - 4, txt, 12, C["primary_stroke"],
             container_id=id, align="center", valign="middle"),
    ]


def wrap(elements):
    return json.dumps({
        "type": "excalidraw",
        "version": 2,
        "source": "https://excalidraw.com",
        "elements": elements,
        "appState": {"viewBackgroundColor": "#ffffff", "gridSize": 20},
        "files": {},
    }, indent=2)


# ============ PROJECT DIAGRAMS ============
# Every label below is backed by the project's own code or README.

STYLES = {
    "start": ("start_fill", "start_stroke"), "end": ("end_fill", "end_stroke"),
    "ai": ("ai_fill", "ai_stroke"), "primary": ("primary_fill", "primary_stroke"),
    "secondary": ("secondary_fill", "secondary_stroke"), "tertiary": ("tertiary_fill", "tertiary_stroke"),
    "decision": ("decision_fill", "decision_stroke"), "error": ("error_fill", "error_stroke"),
}


class Diagram:
    """Elements of one diagram. Sections run from y=95 to `bottom`, x from 40 to 1550."""

    def __init__(self, title, summary, bottom=405):
        self.bottom = bottom
        self.n = 0
        self.els = [text("title", 50, 15, 1500, 35, title, 26, C["title_color"], align="left")]
        self.els += summary_bar("sum", 50, 55, 1500, 28, summary)

    def _id(self, prefix):
        self.n += 1
        return f"{prefix}_{self.n}"

    def section(self, x, w, label):
        self.els += section_boundary(self._id("sec"), x, 95, w, self.bottom - 95, label)

    def box(self, x, y, w, h, label, kind, size=13, shape=rect):
        rid = self._id("box")
        tid = f"{rid}_t"
        fill, stroke = STYLES[kind]
        height = (label.count("\n") + 1) * size * 1.25
        color = C["on_dark"] if kind == "primary" else C["on_light"]
        self.els.append(shape(rid, x, y, w, h, C[fill], C[stroke], tid))
        self.els.append(text(tid, x + 8, y + (h - height) / 2, w - 16, height, label, size, color, rid))

    def code(self, x, y, w, h, code_text):
        self.els += code_block(self._id("cb"), x, y, w, h, code_text)

    def note(self, x, y, w, txt, size=11, align="left"):
        height = (txt.count("\n") + 1) * size * 1.25
        self.els.append(text(self._id("note"), x, y, w, height, txt, size, C["body_color"], align=align))

    def link(self, x1, y1, x2, y2, kind, dashed=False):
        stroke = C[STYLES[kind][1]]
        self.els.append(arrow(self._id("a"), x1, y1, [[0, 0], [x2 - x1, y2 - y1]], stroke, dashed=dashed))


def enterprise_playground():
    """Banking page capture, optional QLoRA scripts, router, RAG, 14B generation."""
    d = Diagram(
        "Enterprise Playground — Local AI UI Generator",
        "Capture Banking Pages  →  ChromaDB Index  →  Router (keywords, then 3B)  →  14B Generator  →  SSE Stream  |  local via Ollama, no per-token fees",
    )
    d.section(40, 286, "DATA CAPTURE")
    d.box(60, 125, 210, 55, "Playwright +\nBeautifulSoup", "start", 14)
    d.box(60, 200, 210, 55, "Banking Page\nCapture", "start", 14)
    d.code(60, 280, 246, 55, "Screenshots and\nstructured workflow data")
    d.link(165, 180, 165, 200, "start")

    d.section(346, 286, "QLORA SCRIPTS (OPTIONAL)")
    d.box(366, 125, 210, 55, "Prepare → Train\n→ Merge Adapter", "ai", 14)
    d.box(366, 200, 210, 45, "Ollama Model", "ai", 13)
    d.code(366, 265, 246, 100, "Local profile: 7B\n  r=16, alpha=32, lr=2e-4\nCloud profile: 14B\n  r=32, alpha=64, lr=1e-4\nRecorded run used 7B")
    d.link(270, 228, 366, 155, "ai", dashed=True)
    d.link(471, 180, 471, 200, "ai")

    d.section(652, 286, "ROUTING")
    d.box(735, 125, 120, 90, "Smart\nRouter", "decision", 12, shape=diamond)
    d.box(672, 240, 110, 45, "3B Chat", "tertiary", 12)
    d.box(808, 240, 110, 45, "Code Task", "primary", 12)
    d.code(672, 300, 246, 90, "1. keyword rules\n2. qwen2.5:3b if unclear\nResponse cache: exact and\n  fuzzy string match (difflib)")
    d.link(765, 200, 727, 240, "decision")
    d.link(825, 200, 863, 240, "decision")

    d.section(958, 286, "RAG CONTEXT")
    d.box(978, 125, 210, 55, "ChromaDB\nnomic-embed-text", "primary", 13)
    d.box(978, 200, 210, 55, "3B Context\nSummary", "secondary", 13)
    d.code(978, 280, 246, 65, "top_k = 3 (default)\nGenerator context: 8192\nRouter context: 2048")
    d.link(918, 255, 978, 155, "primary")
    d.link(1083, 180, 1083, 200, "primary")

    d.section(1264, 286, "GENERATION + OUTPUT")
    d.box(1284, 125, 210, 55, "qwen2.5-coder:14b\nHTML Generation", "ai", 13)
    d.box(1284, 200, 210, 55, "SSE Stream\n→ Dashboard", "end", 14)
    d.code(1284, 280, 246, 65, "Next.js dashboard: 7 tabs\nFastAPI dashboard: 8 tabs\nStock models by default")
    d.link(1188, 228, 1284, 155, "secondary")
    d.link(1389, 180, 1389, 200, "end")
    return d.els


def agenthire():
    """The web app's fixed five-call pipeline, plus the unwired graph and MCP servers."""
    d = Diagram(
        "AgentHire — Five-Agent Job Search Assistant",
        "Chat Request  →  POST /api/orchestrate  →  5 Ollama Calls (fixed order)  →  SSE Stream  →  React Dashboard  |  qwen2.5-coder:14b",
        bottom=435,
    )
    d.section(40, 240, "INPUT")
    d.box(60, 125, 180, 50, "Chat Request", "start")
    d.box(60, 195, 180, 50, "Resume Upload\n(.txt)", "start")
    d.code(60, 265, 200, 85, "Parsed profile (JSON):\n  skills\n  experience\n  education")
    d.link(150, 245, 150, 265, "start")

    d.section(300, 490, "WEB APP PIPELINE (LOCAL OLLAMA)")
    agents = [
        ("Profile Analyst", "Skills and strengths", "start"),
        ("Market Researcher", "Model-generated job ideas", "primary"),
        ("Match Scorer", "Skill, exp, edu, culture", "decision"),
        ("Resume Tailor", "Resume and ATS suggestions", "secondary"),
        ("Interview Coach", "Topics and questions", "ai"),
    ]
    for i, (name, detail, kind) in enumerate(agents):
        y = 122 + i * 53
        d.box(345, y, 190, 40, name, kind, 12)
        d.note(555, y + 13, 225, detail)
        if i:
            d.link(440, y - 13, 440, y, "ai")
    d.code(320, 385, 450, 40, "Match output: 0-100 scores, skillGaps, strengths, reasoning")
    d.link(240, 150, 345, 142, "start")

    d.section(810, 300, "OUTPUT")
    d.box(850, 125, 220, 50, "SSE Event Stream", "end")
    d.box(850, 195, 220, 50, "Zustand Store +\nReact Dashboard", "end")
    d.code(830, 265, 260, 70, "Fills the Jobs, Matches and\nInterview Prep pages.\nData kept in localStorage")
    d.note(830, 355, 260, "Job listings come from the model;\nno job board is queried")
    d.link(790, 150, 850, 150, "end")
    d.link(960, 175, 960, 195, "end")

    d.section(1130, 420, "ALSO IN THE REPO (APP DOES NOT CALL THESE)")
    d.box(1150, 125, 240, 50, "LangGraph Graph\n(used by its tests)", "ai")
    d.code(1150, 185, 380, 55, "router → agent node → router → end\nOllama by default, Anthropic optional")
    d.box(1150, 265, 240, 50, "MCP Servers (stdio)\n5 agents + project-tools", "secondary", 12)
    d.code(1150, 325, 380, 55, "The five agent servers call the\nAnthropic API (not local)")
    return d.els


def llm_gateway():
    """Auth, cache, weighted router, five providers, breakers and fallback."""
    d = Diagram(
        "LLM Gateway — Multi-Provider Routing Engine",
        "OpenAI-style Request  →  Key Budget + Rate Limit  →  Similarity Cache  →  Weighted Router  →  5 Providers  →  Circuit Breakers + Fallback",
        bottom=375,
    )
    d.section(40, 230, "INGRESS")
    d.box(60, 125, 190, 50, "API Request\nOpenAI-style", "start")
    d.code(60, 190, 190, 80, "POST\n/v1/chat/completions\n{ model: \"auto\",\n  messages: [...] }")
    d.box(60, 285, 190, 45, "Semantic Cache", "secondary", 12)
    d.note(60, 336, 190, "non-streaming, cosine 0.95")

    d.section(290, 290, "CONTROL PLANE")
    d.box(320, 122, 230, 45, "Per-key Budget\n+ Rate Limit", "decision", 12)
    d.box(370, 182, 130, 90, "Smart\nRouter", "decision", 12, shape=diamond)
    d.code(310, 287, 250, 75, "balanced (default):\n  cost .40, quality .35,\n  latency .25\nalso: cost | quality | latency")
    d.link(250, 150, 320, 145, "start")
    d.link(435, 167, 435, 182, "decision")

    d.section(600, 480, "PROVIDERS  (model used for \"auto\")")
    providers = [
        ("Ollama (local)", "ai", "llama3.2"),
        ("Groq", "primary", "openai/gpt-oss-120b"),
        ("Together AI", "secondary", "zai-org/GLM-5.3-Flash"),
        ("OpenAI", "tertiary", "gpt-4o"),
        ("Anthropic", "tertiary", "claude-sonnet-5-6"),
    ]
    for i, (name, kind, model) in enumerate(providers):
        y = 118 + i * 48
        d.box(660, y, 180, 38, name, kind, 11)
        d.note(860, y + 12, 210, model)
        d.link(500, 227, 660, y + 19, "decision")

    d.section(1100, 450, "RESILIENCE + OUTPUT")
    d.box(1120, 125, 180, 50, "Circuit Breaker\n+ Fallback", "error", 12)
    d.code(1120, 190, 210, 90, "CLOSED → OPEN → HALF_OPEN\n5 failures open it,\nretry after 30 s.\nOpen providers are\nskipped")
    d.box(1350, 125, 180, 50, "Response\n+ Metrics", "end")
    d.code(1350, 190, 180, 70, "Prometheus metrics\n+ Grafana dashboard\n\nRequest logs in\nPostgreSQL")
    d.link(1080, 150, 1120, 150, "error")
    d.link(1300, 150, 1350, 150, "end")
    return d.els


def rag_eval_engine():
    """Ingestion, weighted RRF retrieval, generation, 4 judged + 1 heuristic metrics."""
    d = Diagram(
        "RAG Eval Engine — Hybrid Retrieval + Built-in Evaluation",
        "Documents  →  Chunk + Embed  →  BM25 + Qdrant (RRF)  →  LLM Generation  →  Evaluation  →  SQLite + Dashboard",
    )
    d.section(40, 280, "DOCUMENT INGESTION")
    d.box(60, 125, 200, 50, "Document\nIngestion", "start", 14)
    d.box(60, 195, 200, 45, "Chunking\n(recursive default)", "start", 12)
    d.code(60, 260, 240, 90, "PDF, DOCX, TXT, MD, code\nfixed | recursive | semantic\n512 tokens, 50 overlap\nall-MiniLM-L6-v2")
    d.link(160, 175, 160, 195, "start")

    d.section(340, 290, "HYBRID RETRIEVAL")
    d.box(360, 125, 120, 45, "BM25\nSparse", "primary", 12)
    d.box(495, 125, 120, 45, "Qdrant\nDense", "primary", 12)
    d.box(395, 195, 180, 50, "Weighted RRF\nFusion", "secondary")
    d.code(360, 260, 250, 65, "RRF k=60\nalpha=0.7 toward vector\ntop_k=5 (default)")
    d.link(260, 217, 360, 148, "primary")
    d.link(420, 170, 460, 195, "primary")
    d.link(555, 170, 515, 195, "primary")

    d.section(650, 260, "LLM GENERATION")
    d.box(670, 130, 220, 55, "Ollama / OpenAI /\nAnthropic", "ai")
    d.box(670, 205, 220, 40, "Semantic Query Cache", "secondary", 12)
    d.code(670, 260, 220, 90, "threshold 0.95\nTTL 1 hour\nA hit skips retrieval,\ngeneration and judging")
    d.link(575, 220, 670, 160, "ai")

    d.section(930, 340, "EVALUATION")
    metrics = [
        ("Faithfulness", "end", "LLM judge"),
        ("Relevance", "end", "LLM judge"),
        ("Hallucination", "error", "LLM judge"),
        ("Context Recall", "decision", "LLM judge"),
        ("Context Precision", "decision", "word overlap"),
    ]
    for i, (name, kind, method) in enumerate(metrics):
        y = 120 + i * 37
        d.box(950, y, 180, 30, name, kind, 11)
        d.note(1145, y + 9, 115, method)
    d.code(950, 312, 300, 80, "Queries (streamed or not):\n  faithfulness + relevance\nBatch test sets: all five\n  (recall needs ground truth)")
    d.link(890, 157, 950, 135, "ai")

    d.section(1290, 260, "DASHBOARD")
    d.box(1310, 130, 220, 55, "Next.js 16\nDashboard", "end")
    d.note(1310, 200, 220, "6 pages:\nQuery, Documents,\nRetrieval, Eval,\nTest Sets, Settings")
    d.code(1310, 285, 220, 55, "Scores stored in\nSQLite and charted")
    d.link(1270, 157, 1310, 157, "end")
    return d.els


def ml_portfolio():
    """Three learning projects: GPT with SFT/DPO, PPO agent, hybrid retrieval."""
    d = Diagram(
        "ML Portfolio — Hand-Written PyTorch Projects",
        "PyTorch  →  GPT with SFT + DPO  |  PPO Game Agent  |  Hybrid Retrieval + Feedback  —  three learning projects",
        bottom=395,
    )
    d.section(40, 280, "SHARED STACK")
    d.box(60, 125, 200, 60, "PyTorch", "ai", 14)
    d.code(60, 205, 240, 120, "Hand-written: model,\n  DPO, PPO, rank fusion\nLibraries: tiktoken,\n  datasets, FAISS,\n  rank-bm25,\n  sentence-transformers")

    d.section(340, 390, "GPT TRANSFORMER")
    d.box(360, 125, 200, 55, "GPT Transformer\nGPT-2 Small shape", "ai")
    d.box(360, 200, 200, 45, "SFT → DPO", "secondary", 12)
    d.code(360, 265, 350, 110, "n_layer=12, n_head=12\nvocab=50257, context=1024\nPretraining: TinyStories\nBPE tokenizer written by hand\n  (training uses tiktoken)")
    d.link(460, 180, 460, 200, "ai")

    d.section(750, 380, "PPO GAME AGENT")
    d.box(770, 125, 200, 55, "PPO Agent\nMiniGrid", "primary")
    d.box(770, 200, 200, 45, "CNN Encoder + GAE", "secondary", 12)
    d.code(770, 265, 340, 90, "clip=0.2, gamma=0.99\nGAE lambda=0.95\nbatch=256, epochs=4\nlr=2.5e-4")
    d.link(870, 180, 870, 200, "primary")

    d.section(1150, 400, "HYBRID RETRIEVAL")
    d.box(1170, 125, 220, 55, "BM25 + FAISS (flat)\nRank Fusion", "secondary")
    d.box(1170, 200, 220, 45, "Feedback → DPO Pairs", "tertiary", 12)
    d.code(1170, 265, 360, 90, "all-MiniLM-L6-v2, RRF k=60\nDPO-style encoder fine-tuning\nEval: MRR, NDCG, Recall, Precision\nRetrieval only, no answer generation")
    d.link(1280, 180, 1280, 200, "secondary")
    return d.els


def nosce():
    """Learner context -> analogy engine -> LLM -> analogy, quiz -> SM-2 review API."""
    d = Diagram(
        "Nosce — Personalized Analogy Engine",
        "Learner Profile + Concept  →  Prompt Builder  →  LLM  →  Analogy + Explanation + Quiz  →  Spaced-Repetition API",
    )
    d.section(40, 280, "INPUTS")
    d.box(60, 125, 210, 45, "Learner Profile", "start", 14)
    d.box(60, 182, 210, 45, "Concept\n(library or custom)", "start", 12)
    d.code(60, 240, 240, 100, "knownDomains, expertise,\nprofession, location,\neducationLevel, interests,\npreferredStyle,\ndifficultyLevel")
    d.note(60, 350, 240, "Optional aptSALT import\nadds to known domains")

    d.section(340, 280, "ANALOGY ENGINE")
    d.box(360, 125, 220, 50, "POST /api/v1/\nanalogies/generate", "decision", 12)
    d.box(360, 195, 220, 50, "buildPrompt()\nprofile + concept", "ai")
    d.code(360, 260, 240, 90, "Daily limit by tier:\n  free 5, pro 100, api 1000\nStyles: storytelling,\n  technical, visual,\n  conversational")
    d.link(270, 147, 360, 150, "start")
    d.link(270, 204, 360, 214, "start")
    d.link(470, 175, 470, 195, "ai")

    d.section(640, 260, "LLM")
    d.box(660, 125, 220, 50, "Anthropic Claude", "ai")
    d.box(660, 200, 220, 50, "OpenAI\ngpt-4o-mini", "secondary", 12)
    d.box(660, 275, 220, 50, "Template\nFallback", "tertiary", 12)
    d.note(660, 340, 220, "Each is tried only if the\none above returns nothing")
    d.link(580, 220, 660, 150, "ai")
    d.link(770, 175, 770, 200, "secondary", dashed=True)
    d.link(770, 250, 770, 275, "secondary", dashed=True)

    d.section(920, 320, "ANALOGY RESULT")
    d.box(940, 125, 220, 50, "Analogy +\nExplanation", "end", 14)
    d.box(940, 195, 220, 50, "Quiz +\nFollow-up Questions", "end", 12)
    d.code(940, 260, 280, 105, "{ analogy,\n  sourceDomain,\n  explanation,\n  followUp: [ ... ],\n  quiz: { question, options,\n    correctIdx, explanation } }")
    d.link(880, 150, 940, 150, "end")
    d.link(1050, 175, 1050, 195, "end")

    d.section(1260, 290, "SAVE + REVIEW")
    d.box(1280, 125, 220, 50, "Postgres (Prisma)\nhistory + progress", "primary", 12)
    d.box(1280, 195, 220, 50, "SM-2 Schedule\n(review API)", "secondary")
    d.code(1280, 260, 250, 80, "GET  /api/v1/review\n  due items\nPOST /api/v1/review\n  review quality")
    d.note(1280, 355, 250, "The UI does not yet submit\nreviews")
    d.link(1160, 150, 1280, 150, "primary")
    d.link(1390, 175, 1390, 195, "secondary")
    return d.els


def tech_deep_dive():
    """TypeScript content files rendered as a static site across 8 projects."""
    d = Diagram(
        "Tech Deep Dive — Interactive Knowledge Base",
        "TypeScript Data Files  →  8 Projects  →  51 Technologies (67 write-ups)  →  Next.js 16 Static Export",
        bottom=395,
    )
    d.section(40, 300, "CONTENT + BUILD")
    d.box(60, 125, 220, 55, "Project Data\n(TypeScript)", "primary", 14)
    d.box(60, 200, 220, 50, "Next.js 16\nStatic Export", "secondary")
    d.code(60, 265, 260, 80, "src/data/projects/*.ts\noutput: \"export\"\nReact 19, Tailwind 4,\nshadcn/ui")
    d.link(170, 180, 170, 200, "primary")

    d.section(360, 720, "8 PROJECTS — TECHNOLOGY WRITE-UPS PER PROJECT")
    projects = [
        ("LLM Gateway", 12, "primary"), ("RAG Eval Engine", 8, "ai"),
        ("AgentHire", 8, "secondary"), ("Enterprise Playground", 10, "tertiary"),
        ("Mole World", 8, "start"), ("WebGL Library", 4, "error"),
        ("CE Academy", 7, "decision"), ("CE for Agent Systems", 10, "end"),
    ]
    for i, (name, count, kind) in enumerate(projects):
        x = 380 + (i % 4) * 173
        y = 135 + (i // 4) * 100
        d.box(x, y, 160, 40, name, kind, 11)
        d.note(x, y + 46, 160, f"{count} write-ups", align="center")
    d.code(380, 340, 680, 40, "67 write-ups covering 51 distinct technologies and concepts")

    d.section(1110, 440, "VIEWS PER PROJECT")
    views = ["Overview + Core Concepts", "Architecture + CI/CD", "Design Patterns", "Technology Deep Dives"]
    for i, name in enumerate(views):
        d.box(1130, 122 + i * 45, 260, 36, name, "end", 12)
    d.code(1130, 312, 400, 70, "Each technology: ELI10, analogy,\norigin story, code examples,\npros and cons, alternatives, reading")
    d.link(1080, 210, 1130, 210, "end")
    return d.els


def claude_dashboard():
    """Hooks post events; the page polls Next.js routes over ~/.claude data."""
    d = Diagram(
        "Claude Dashboard — Claude Code Mission Control",
        "Claude Code Hooks  →  POST /api/events  →  In-Memory Store  →  Page Polls API Routes (10 s)  →  Canvas Ecosystem View + Charts",
    )
    d.section(40, 260, "EVENT SOURCE")
    d.box(60, 125, 200, 55, "Claude Code", "ai", 14)
    d.box(60, 200, 200, 45, "Hooks", "ai")
    d.code(60, 265, 220, 110, "Reads ~/.claude/:\n  agents/\n  commands/\n  teams/\n  stats-cache.json\nand .claude.json")
    d.link(160, 180, 160, 200, "ai")

    d.section(320, 280, "INGEST")
    d.box(340, 125, 220, 55, "POST /api/events", "primary")
    d.box(340, 200, 220, 50, "Events Store\n(in memory, max 500)", "secondary", 12)
    d.code(340, 270, 240, 55, "Daily receipt log:\n~/.claude/receipts/\n  YYYY-MM-DD.md")
    d.link(260, 222, 340, 152, "primary")
    d.link(450, 180, 450, 200, "secondary")

    d.section(620, 300, "API ROUTES")
    d.box(640, 130, 220, 55, "Next.js Route\nHandlers", "secondary", 14)
    d.code(640, 205, 260, 110, "GET /api/registry\nGET /api/mcp\nGET /api/stats\nGET /api/events\nGET /api/agents\nfetched every 10 s")
    d.link(560, 222, 640, 160, "secondary")

    d.section(940, 300, "VISUALIZATION")
    d.box(960, 125, 220, 55, "Canvas Ecosystem\nView", "end")
    d.box(960, 200, 220, 50, "Recharts\nDashboard", "end")
    d.code(960, 265, 260, 90, "Nodes: agents, MCP\n  servers, skills, teams\nCharts: tools, cost,\n  sessions, model tokens")
    d.link(860, 155, 960, 152, "end")

    d.section(1260, 290, "MANAGE + MONITOR")
    d.box(1280, 125, 220, 45, "Agent Kanban", "decision", 12)
    d.box(1280, 182, 220, 45, "MCP Server Toggles", "decision", 12)
    d.box(1280, 239, 220, 45, "Skills + Teams", "decision", 12)
    d.box(1280, 296, 220, 45, "Live Event Feed", "decision", 12)
    return d.els


def claude_pilot():
    """Hook scripts -> API routes -> SQLite -> SSE -> views; MCP server and CLI."""
    d = Diagram(
        "Claude Pilot — Mission Control for Claude Code",
        "Claude Code  →  Hook Scripts  →  Next.js API Routes  →  SQLite  →  SSE  →  Dashboard Views  |  run from source",
    )
    d.section(40, 270, "SOURCE")
    d.box(60, 125, 200, 50, "Claude Code", "ai", 14)
    d.box(60, 195, 200, 50, "7 Hook Scripts", "start")
    d.code(60, 265, 230, 80, "From a clone:\nnpm ci\nnpm run build\nnode bin/cli.js setup")
    d.link(160, 175, 160, 195, "ai")

    d.section(330, 290, "API")
    d.box(350, 125, 220, 55, "Next.js Route\nHandlers", "secondary", 14)
    d.code(350, 200, 250, 110, "POST /api/events\nPOST /api/v2/receipts\nPOST /api/v2/handoffs\nPOST /api/v2/channels/\n  1/messages")
    d.link(260, 220, 350, 152, "start")

    d.section(640, 280, "STORAGE")
    d.box(660, 125, 220, 55, "SQLite\n~/.claude/pilot.db", "primary", 13)
    d.code(660, 200, 240, 95, "17 tables, including\n  events, sessions, alerts,\n  handoffs, channels,\n  receipts, phase_gates")
    d.box(660, 320, 220, 45, "SSE Event Stream", "secondary", 12)
    d.link(570, 152, 660, 152, "primary")

    d.section(940, 310, "DASHBOARD (13 VIEWS)")
    d.box(960, 125, 210, 45, "Live + Sessions", "end", 12)
    d.box(960, 182, 210, 45, "Projects + Costs", "end", 12)
    d.box(960, 239, 210, 45, "Agents, MCP, Hooks", "end", 12)
    d.box(960, 296, 210, 45, "Alerts + Webhooks", "end", 12)
    d.link(880, 342, 960, 148, "end")

    d.section(1270, 280, "COORDINATION + ACCESS")
    d.box(1290, 125, 220, 45, "Handoff Pipeline", "decision", 12)
    d.code(1290, 180, 240, 70, "Task → Claim → Act →\nReceipt → Verify\nPhases: PLAN, ACT, VERIFY")
    d.box(1290, 265, 220, 45, "MCP Server: 6 tools", "ai", 12)
    d.box(1290, 320, 220, 45, "CLI: claude-pilot", "tertiary", 12)
    return d.els


def animated_webgl():
    """Standalone Three.js pages, their collections, shared scripts and embedding."""
    d = Diagram(
        "Animated WebGL Library — 130 Visualization Pages",
        "Plain HTML + JavaScript  →  Three.js r128 from a CDN  →  WebGL  →  Standalone Pages  →  Iframe or Canvas Embed  |  no build step",
    )
    d.section(40, 300, "RENDERING CORE")
    d.box(60, 125, 220, 55, "Three.js r128\n(cdnjs)", "primary", 14)
    d.box(60, 200, 220, 45, "Standalone HTML Page", "secondary", 12)
    d.code(60, 265, 260, 90, "new THREE.WebGLRenderer({\n  canvas,\n  antialias: true,\n  alpha: true\n})")
    d.link(170, 180, 170, 200, "primary")

    d.section(360, 560, "COLLECTIONS")
    d.box(380, 130, 250, 55, "50 Journeys\nambient scenes", "ai")
    d.box(650, 130, 250, 55, "Human Figure\nMotion Studies", "decision")
    d.box(380, 210, 250, 55, "Life Journey\nSeries", "start")
    d.box(650, 210, 250, 55, "Aesthetic Figure\nCompositions", "tertiary")
    d.code(380, 290, 520, 65, "Examples: breathing-circle, ink-flow, phoenix-rise,\nconstellation-beings, river-flow, metamorphosis,\nlone-wanderer, memory-constellation")
    d.link(280, 222, 380, 158, "secondary")

    d.section(940, 300, "SHARED SCRIPTS")
    d.box(960, 130, 260, 45, "particle-being-library.js", "secondary", 12)
    d.box(960, 187, 260, 45, "theme-system.js", "secondary", 12)
    d.box(960, 244, 260, 45, "shaders.js", "secondary", 12)
    d.box(960, 301, 260, 45, "audio-engine.js", "secondary", 12)
    d.note(960, 360, 260, "Loaded only by some pages")

    d.section(1260, 290, "EMBEDDING")
    d.box(1280, 125, 220, 45, "Iframe Background", "end", 12)
    d.box(1280, 182, 220, 45, "Corner Element", "end", 12)
    d.box(1280, 239, 220, 45, "Copy the Canvas", "end", 12)
    d.code(1280, 300, 250, 65, "<iframe\n  src=\"50-journeys/\n  drift-patterns.html\">")
    return d.els


def mole_world():
    """Private pipeline -> JSON job files -> API routes and SSE -> dashboard pages."""
    d = Diagram(
        "Mole World Dashboard — AI Film Production Dashboard",
        "WhatsApp Message  →  Pipeline Workers  →  JSON Job Files  →  Next.js API Routes + SSE  →  Dashboard  |  demo JSON on GitHub Pages",
    )
    d.section(40, 360, "PIPELINE (SEPARATE PRIVATE REPO)")
    d.box(60, 125, 220, 50, "WhatsApp Bridge", "start", 14)
    d.box(60, 195, 220, 50, "Pipeline Workers", "ai", 14)
    d.code(60, 265, 320, 90, "Higgsfield.ai: images and video\nOllama: qwen3:14b, minicpm-v\nF5-TTS + OpenVoice narration\nFFmpeg compositing")
    d.link(170, 175, 170, 195, "start")

    d.section(420, 300, "FILE-BASED IPC")
    d.box(440, 125, 240, 50, "whatsapp-jobs.json", "secondary")
    d.box(440, 195, 240, 50, "Demo Snapshots\ndata/demo-*.json", "tertiary", 12)
    d.code(440, 265, 260, 65, "Without the pipeline, the\ndashboard shows the\nsample data")
    d.link(280, 220, 440, 152, "secondary")

    d.section(740, 300, "API")
    d.box(760, 125, 240, 55, "Next.js Route\nHandlers (43)", "primary", 14)
    d.box(760, 200, 240, 45, "SSE Status Stream", "primary", 12)
    d.code(760, 265, 260, 65, "The GitHub Pages build\nremoves API routes and\nserves demo JSON only")
    d.link(680, 150, 760, 152, "primary")
    d.link(880, 180, 880, 200, "primary")

    d.section(1060, 490, "DASHBOARD (28 PAGE ROUTES)")
    pages = ["Clips + Compose", "Storyboard", "Voice Lab", "Queue + Production", "Content + Research", "Analytics"]
    for i, name in enumerate(pages):
        d.box(1080 + (i % 2) * 230, 125 + (i // 2) * 60, 215, 45, name, "end", 12)
    d.code(1080, 310, 445, 50, "Next.js 16, React 19, TypeScript,\nTailwind 4, Zustand 5, Recharts")
    d.link(1000, 222, 1080, 148, "end")
    return d.els


def context_academy():
    """Static site: six academies and their scenario playgrounds."""
    d = Diagram(
        "Context Engineering Academy — 6 Interactive Academies",
        "TypeScript Content Files  →  Next.js 16 Static Export  →  6 Academies (74 chapters)  →  Interactive Playgrounds  →  GitHub Pages",
    )
    d.section(40, 280, "PLATFORM CORE")
    d.box(60, 125, 220, 55, "Content Files\nsrc/lib/", "secondary", 13)
    d.box(60, 200, 220, 55, "Next.js 16\nStatic Export", "primary", 14)
    d.code(60, 275, 240, 80, "App Router\nReact 19, TypeScript\nTailwind 4, shadcn/ui\nState: React hooks")
    d.link(170, 180, 170, 200, "primary")

    d.section(340, 740, "6 ACADEMIES — 74 CHAPTERS")
    academies = [
        ("Context Engineering", "11 chapters", "start"),
        ("Agent Observability", "13 chapters", "primary"),
        ("LLM Evals", "13 chapters", "ai"),
        ("Agentic RAG", "13 chapters", "secondary"),
        ("Multi-Agent", "12 chapters", "decision"),
        ("Tool Use & MCP", "12 chapters", "end"),
    ]
    for i, (name, chapters, kind) in enumerate(academies):
        x = 365 + (i % 3) * 235
        y = 130 + (i // 3) * 100
        d.box(x, y, 210, 40, name, kind, 12)
        d.note(x, y + 46, 210, chapters, align="center")
    d.code(365, 335, 680, 50, "Each academy: code examples (bad vs good), anti-patterns,\nbest-practice checklists, curated resources")
    d.link(280, 228, 365, 150, "primary")

    d.section(1100, 450, "PLAYGROUNDS")
    d.box(1120, 125, 240, 55, "Toggle Context\nComponents", "end")
    d.box(1120, 200, 240, 55, "Quality Score\n0-100", "end")
    d.code(1120, 275, 410, 70, "Context Engineering: 5 scenarios\nThe other five academies: 3 each")
    d.link(1240, 180, 1240, 200, "end")
    return d.els


# ============ PROJECT REGISTRY ============

PROJECTS = {
    "enterprise-playground": enterprise_playground,
    "agenthire": agenthire,
    "llm-gateway": llm_gateway,
    "rag-eval-engine": rag_eval_engine,
    "ml-portfolio": ml_portfolio,
    "nosce": nosce,
    "tech-deep-dive": tech_deep_dive,
    "claude-dashboard": claude_dashboard,
    "claude-pilot": claude_pilot,
    "animated-webgl-library": animated_webgl,
    "mole-world-dashboard": mole_world,
    "context-engineering-academy": context_academy,
}

# Generate all diagrams
output_dir = os.path.join(os.path.dirname(__file__), "..", "public", "images", "diagrams")
os.makedirs(output_dir, exist_ok=True)

for slug, gen_fn in PROJECTS.items():
    elements = gen_fn()
    excalidraw_json = wrap(elements)
    filepath = os.path.join(output_dir, f"{slug}.excalidraw")
    with open(filepath, "w") as f:
        f.write(excalidraw_json)
    count = len([e for e in elements if not isinstance(e, list)])
    print(f"Generated: {slug}.excalidraw ({count} elements)")

print(f"\nAll {len(PROJECTS)} diagrams generated in {output_dir}")
