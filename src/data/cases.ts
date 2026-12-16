export interface Case {
  slug: string; year: string;
  t_pt: string; t_en: string;
  d_pt: string; d_en: string;
}

export const CASES: Case[] = [
    { slug:"estech/neo", year:"2023 →",
      t_pt:"IoT industrial em escala", t_en:"Industrial IoT at scale",
      d_pt:"Plataforma SaaS que monitora 60k+ equipamentos do varejo. Ingestão com Kafka, séries temporais no InfluxDB e alertas que abrem chamado sozinhos.",
      d_en:"SaaS platform monitoring 60k+ retail devices. Kafka ingestion, time series in InfluxDB and alerts that open tickets on their own." },
    { slug:"bookers/checkout", year:"2024",
      t_pt:"Checkout com KYC e Face ID", t_en:"Checkout with KYC and Face ID",
      d_pt:"E-commerce internacional de ingressos. KYC completo (e-mail, telefone, biometria) e Face ID no pagamento, sobre Laravel Octane + Swoole.",
      d_en:"International ticketing e-commerce. Full KYC (email, phone, biometrics) and Face ID at payment, on Laravel Octane + Swoole." },
    { slug:"stratesys/fiscal", year:"2024",
      t_pt:"Fiscal integrado ao SAP", t_en:"Tax layer integrated with SAP",
      d_pt:"Documentos fiscais eletrônicos (NF-e, NFS-e, CT-e) integrados ao SAP — ponte onde um erro vira multa.",
      d_en:"Electronic tax documents (NF-e, NFS-e, CT-e) integrated with SAP — a bridge where one error means a fine." }
  ];
