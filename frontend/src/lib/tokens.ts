export const colors = {
  mist: "#F5F7FA",
  birch: "#E9EFEF",
  baltic: "#12324F",
  fjord: "#0D2B3C",
  aurora: "#5CB8B2",
  copper: "#C38154",
  onyx: "#1B1F23",
} as const;

export const spacing = [8, 16, 24, 32, 40, 56, 72, 96] as const;

export const typography = {
  primary: "DM Sans",
  secondary: "Spectral",
} as const;

export const buttons = {
  primary: {
    background: colors.baltic,
    color: colors.mist,
  },
  secondary: {
    background: "transparent",
    color: colors.baltic,
    border: `1px solid ${colors.baltic}`,
  },
  accent: {
    background: colors.copper,
    color: colors.mist,
  },
} as const;
