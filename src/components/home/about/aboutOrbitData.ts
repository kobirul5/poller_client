export interface OrbitImageItem {
  id: string;
  src: string;
  alt: string;
}

export interface OrbitBreakpointConfig {
  radius: number;
  cardSize: number;
  textInitialY: number;
  emergeStartY: number;
  emergedArcY: number;
  spreadStep: number;
}

export const ORBIT_IMAGES: OrbitImageItem[] = [
  {
    id: "turbine-aerial",
    src: "/images/turbine-aerial.jpg",
    alt: "Wind turbine aerial view",
  },
  {
    id: "wind-turbine-field",
    src: "/images/wind-turbine-field.jpg",
    alt: "Wind turbines across green hills",
  },
  {
    id: "technician-solar",
    src: "/images/technician-solar.jpg",
    alt: "Solar energy technician inspecting panels",
  },
  {
    id: "wind-clean",
    src: "/images/wind-clean.jpg",
    alt: "Clean wind turbine against blue sky",
  },
  {
    id: "eco-house",
    src: "/images/eco-house.jpg",
    alt: "Eco-friendly home powered by rooftop solar",
  },
  {
    id: "solar-panel-blue",
    src: "/images/solar-panel-blue.jpg",
    alt: "High-efficiency solar photovoltaic array",
  },
  {
    id: "wind-desert",
    src: "/images/wind-desert.jpg",
    alt: "Renewable wind energy installation",
  },
];

export function getOrbitConfigForWidth(width: number): OrbitBreakpointConfig {
  if (width < 640) {
    return {
      radius: 148,
      cardSize: 44,
      textInitialY: 56,
      emergeStartY: 220,
      emergedArcY: 128,
      spreadStep: 24,
    };
  }
  if (width < 768) {
    return {
      radius: 225,
      cardSize: 68,
      textInitialY: 72,
      emergeStartY: 270,
      emergedArcY: 158,
      spreadStep: 36,
    };
  }
  if (width < 1024) {
    return {
      radius: 265,
      cardSize: 80,
      textInitialY: 82,
      emergeStartY: 295,
      emergedArcY: 175,
      spreadStep: 42,
    };
  }
  if (width < 1280) {
    return {
      radius: 305,
      cardSize: 96,
      textInitialY: 92,
      emergeStartY: 325,
      emergedArcY: 192,
      spreadStep: 48,
    };
  }
  return {
    radius: 345,
    cardSize: 112,
    textInitialY: 100,
    emergeStartY: 355,
    emergedArcY: 210,
    spreadStep: 54,
  };
}
