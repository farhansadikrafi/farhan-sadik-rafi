export interface CertificateItem {
  name: string;
  id: string;
  pdf: string;
}

const certUrl = (fileName: string) => encodeURI(`/certificates/${fileName}`);

export const certificates: CertificateItem[] = [
  {
    name: "DraftSight Associate — 2D Design and Drafting",
    id: "C-R4NGPDSW5A",
    pdf: certUrl("DraftSight Associate - 2D Design and Drafting.pdf"),
  },
  {
    name: "SOLIDWORKS Additive Manufacturing Associate",
    id: "C-3ZPMDK8XAR",
    pdf: certUrl("SOLIDWORKS Additive Manufacturing Associate.pdf"),
  },
  {
    name: "SOLIDWORKS Design Associate",
    id: "C-HCNXBEU5PA",
    pdf: certUrl("CSWA-Certificate.pdf"),
  },
  {
    name: "SOLIDWORKS Electrical Design Associate",
    id: "C-P2XD7MK3WQ",
    pdf: certUrl("SOLIDWORKS Electrical Design Associate.pdf"),
  },
  {
    name: "SOLIDWORKS Simulation Associate",
    id: "C-VUY6Q3EX4L",
    pdf: certUrl("SOLIDWORKS Simulation Associate.pdf"),
  },
  {
    name: "SOLIDWORKS Sustainability Associate",
    id: "C-HQXCMV73DL",
    pdf: certUrl("SOLIDWORKS Sustainability Associate.pdf"),
  },
  {
    name: "SOLIDWORKS xDesign Associate",
    id: "C-7K9C5DSEY8",
    pdf: certUrl("SOLIDWORKS x Design Associate.pdf"),
  },
  {
    name: "SOLIDWORKS xMold Associate",
    id: "C-ZWSH52XMBN",
    pdf: certUrl("SOLIDWORKS x mold Associate.pdf"),
  },
  {
    name: "SOLIDWORKS xShape Associate",
    id: "C-9EJA3HGKPR",
    pdf: certUrl("SOLIDWORKS x shape Associate.pdf"),
  },
  {
    name: "SOLIDWORKS PDM Associate",
    id: "C-VWY6743LUD",
    pdf: certUrl("SOLIDWORKS PDM Associate.pdf"),
  },
  {
    name: "SOLIDWORKS 3DEXPERIENCE Swymer Associate",
    id: "C-KZQULDB3FJ",
    pdf: certUrl("3DSwymer Associate.pdf"),
  },
  {
    name: "Collaborative Designer for SOLIDWORKS Associate",
    id: "C-XDEW3GFN42",
    pdf: certUrl("Collaborative Designer for SOLIDWORKS Associate.pdf"),
  },
];
