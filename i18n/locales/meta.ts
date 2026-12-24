const localizationMetadata: Record<string, Language> = {
  ko: {
    isAi: true,
  },
  fr: {
    isAi: true,
  },
  sv: {
    isAi: true,
  },
}

interface Language {
  isAi?: boolean;
}

export default localizationMetadata;