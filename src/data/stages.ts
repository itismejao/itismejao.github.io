export interface Stage {
  id: string; key: string;
  role_pt: string; role_en: string;
  name_pt: string; name_en: string;
  slug: string;
  desc_pt: string; desc_en: string;
  tt: string;
  term: [string, string][];
}

export const STAGES: Stage[] = [
    { id:"01", key:"pipe", role_pt:"entrega", role_en:"ship",
      name_pt:"Pipelines CI/CD", name_en:"CI/CD Pipelines", slug:"servicos/pipelines",
      desc_pt:"GitHub Actions com OIDC, segredos que não vazam e deploy que corre sozinho — do commit ao ambiente certo.",
      desc_en:"GitHub Actions with OIDC, secrets that don't leak and deploys that run themselves — from commit to the right environment.",
      tt:"gh run watch",
      term:[["p","$ "],["cmd","gh run watch\n"],["ok","✓ "],["mut","lint            2s\n"],["ok","✓ "],["mut","test           41s\n"],["ok","✓ "],["mut","build          18s\n"],["ok","✓ "],["mut","deploy:staging 27s\n"],["wait","● "],["mut","deploy:prod    "],["wait","waiting approval"],["caret",""]] },
    { id:"02", key:"secops", role_pt:"o gate", role_en:"the gate",
      name_pt:"Segurança & SecOps", name_en:"Security & SecOps", slug:"servicos/seguranca-secops",
      desc_pt:"SAST, gestão de vulnerabilidades no padrão OWASP, hardening, RBAC, mTLS e segredos — tudo dentro do pipeline. Nada sobe sem passar no gate.",
      desc_en:"SAST, OWASP-based vulnerability management, hardening, RBAC, mTLS and secrets — all inside the pipeline. Nothing ships until the gate passes.",
      tt:"secops-audit",
      term:[["p","$ "],["cmd","secops-audit --target repo:acme/api --image acme/api:latest\n"],["mut","  SAST (OWASP Top 10) ...... "],["bad","3 (A03 injection, A07 auth)\n"],["mut","  dependency CVEs .......... "],["bad","7 (1 critical, 2 high)\n"],["mut","  secrets in git history ... "],["bad","2 found\n"],["mut","  IaC misconfig (tfsec) .... "],["bad","4\n"],["mut","  pipeline permissions ..... "],["bad","overbroad\n"],["mut","  risk score ............... "],["bad","72 / 100\n\n"],["ok","→ "],["cmd","applying hardening plan...\n"],["mut","  SAST clean · CVEs patched · secrets rotated · least-priv OIDC\n"],["mut","  risk score ............... "],["hi","12 / 100  "],["ok","✓ hardened "],["caret",""]] },
    { id:"03", key:"cloud", role_pt:"provisão", role_en:"provision",
      name_pt:"Cloud & IaC", name_en:"Cloud & IaC", slug:"servicos/cloud-iac",
      desc_pt:"Terraform e ambientes reproduzíveis em DigitalOcean, AWS, Azure ou GCP. Nuvem versionada, auditável e igual em dev, staging e produção.",
      desc_en:"Terraform and reproducible environments on DigitalOcean, AWS, Azure or GCP. Cloud that's versioned, auditable and identical across dev, staging and prod.",
      tt:"terraform apply",
      term:[["p","$ "],["cmd","terraform apply\n"],["ok","  + "],["mut","digitalocean_droplet.api     will be created\n"],["ok","  + "],["mut","aws_s3_bucket.backups        will be created\n"],["wait","  ~ "],["mut","azurerm_key_vault.secrets    will be updated\n"],["ok","  + "],["mut","google_compute_address.edge  will be created\n"],["mut","\n  Plan: 3 to add, 1 to change, 0 to destroy.\n\n"],["ok","✓ "],["mut","Apply complete across "],["hi","4 providers "],["mut","(DO, AWS, Azure, GCP)"],["caret",""]] },
    { id:"04", key:"scale", role_pt:"escala", role_en:"scale",
      name_pt:"Escalabilidade", name_en:"Scalability", slug:"servicos/escalabilidade",
      desc_pt:"Filas, cache e mensageria. Escala vertical e horizontal dimensionada pro pico — sem explodir a fatura.",
      desc_en:"Queues, caching and messaging. Vertical and horizontal scaling sized for the peak — without blowing the bill.",
      tt:"kubectl get hpa --watch",
      term:[["p","$ "],["cmd","kubectl get hpa api --watch\n"],["mut","NAME  REPLICAS   CPU\n"],["mut","api   3/3        41%\n"],["wait","api   7/12       88%   ← scaling out\n"],["ok","api   12/12      46%   ✓ stable "],["caret",""]] },
    { id:"05", key:"obs", role_pt:"vigília", role_en:"watch",
      name_pt:"Observabilidade", name_en:"Observability", slug:"servicos/observabilidade",
      desc_pt:"Métricas, traces e logs com dashboards no Grafana. Alertas que notificam o time e já abrem o PR de correção antes do cliente sentir.",
      desc_en:"Metrics, traces and logs with Grafana dashboards. Alerts that notify the team and open the fix PR before the customer notices.",
      tt:"obs tail --service api",
      term:[["p","$ "],["cmd","obs tail --service api\n"],["mut","  p99 128ms    req/s 2.4k    err 0.02%\n"],["wait","  ⚠ alert: queue_depth > 5k\n"],["wait","    → notified #oncall, opened PR #312 (autoscale fix)\n"],["ok","  ✓ drained in 3m    "],["hi","p99 back to 96ms"],["caret",""]] },
    { id:"06", key:"perf", role_pt:"ajuste", role_en:"tune",
      name_pt:"Performance", name_en:"Performance", slug:"servicos/performance",
      desc_pt:"Profiling honesto: onde o tempo e o dinheiro vão embora. Banco, query, I/O e p99 medidos, corrigidos e provados.",
      desc_en:"Honest profiling: where time and money leak. Database, queries, I/O and p99 measured, fixed and proven.",
      tt:"k6 run smoke.js",
      term:[["p","$ "],["cmd","k6 run smoke.js\n"],["mut","  http_req_duration  p95 "],["bad","812ms   (before)\n"],["ok","  → "],["mut","index added, N+1 killed, cache warm\n"],["mut","  http_req_duration  p95 "],["hi","104ms   "],["ok","✓ (after)"],["caret",""]] },
    { id:"07", key:"cost", role_pt:"economia", role_en:"optimize",
      name_pt:"Custo com IA/LLMs", name_en:"AI/LLM Cost", slug:"servicos/custo-ia",
      desc_pt:"Sua conta de IA cresce mais rápido que o produto? Modelo, caching e batching revistos pra cortar gasto sem perder qualidade.",
      desc_en:"Is your AI bill growing faster than the product? Model choice, caching and batching reviewed to cut spend without losing quality.",
      tt:"llm-cost diff",
      term:[["p","$ "],["cmd","llm-cost diff --window 30d\n"],["mut","  baseline   oversized model      $ 6,240 / mo\n"],["ok","  → "],["mut","cache hits 61%, batched, right-sized\n"],["mut","  tuned      same quality         "],["hi","$ 2,180 / mo"],["caret",""]] }
  ];
