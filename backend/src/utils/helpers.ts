export const formatResponse = <T>(data: T, message?: string) => {
  return {
    success: true,
    message,
    data,
  };
};

export const calculateSkillMatchScore = (seekerSkills: string[], requiredSkills: string[]): number => {
  if (!requiredSkills.length) return 100;
  const matched = seekerSkills.filter((skill) =>
    requiredSkills.map((s) => s.toLowerCase()).includes(skill.toLowerCase())
  );
  return Math.round((matched.length / requiredSkills.length) * 100);
};
