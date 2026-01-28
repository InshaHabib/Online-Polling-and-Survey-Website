const validatePoll = ({ question, options, expiryDate }) => {
  if (!question || question.trim() === "")
    return "Question is required";

  if (!options || options.length < 2)
    return "At least 2 options required";

  if (new Date(expiryDate) <= new Date())
    return "Expiry date must be in future";

  return null;
};

export default validatePoll;
