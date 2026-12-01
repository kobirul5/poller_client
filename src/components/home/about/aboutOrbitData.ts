export interface OrbitImageItem {
  id: string;
  src: string;
  alt: string;
}

export interface OrbitBreakpointConfig {
  orbitRadius: number;
  initialClusterRadius: number;
  cardSize: number;
  textInitialY: number;
  textInitialScale: number;
  imageInitialScale: number;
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
      orbitRadius: 154,
      initialClusterRadius: 70,
      cardSize: 46,
      textInitialY: 32,
      textInitialScale: 0.45,
      imageInitialScale: 0.36,
    };
  }
  if (width < 768) {
    return {
      orbitRadius: 238,
      initialClusterRadius: 102,
      cardSize: 68,
      textInitialY: 38,
      textInitialScale: 0.45,
      imageInitialScale: 0.36,
    };
  }
  if (width < 1024) {
    return {
      orbitRadius: 285,
      initialClusterRadius: 118,
      cardSize: 82,
      textInitialY: 44,
      textInitialScale: 0.45,
      imageInitialScale: 0.36,
    };
  }
  if (width < 1280) {
    return {
      orbitRadius: 335,
      initialClusterRadius: 134,
      cardSize: 96,
      textInitialY: 48,
      textInitialScale: 0.45,
      imageInitialScale: 0.36,
    };
  }
  return {
    orbitRadius: 385,
    initialClusterRadius: 148,
    cardSize: 116,
    textInitialY: 54,
    textInitialScale: 0.45,
    imageInitialScale: 0.36,
  };
}
