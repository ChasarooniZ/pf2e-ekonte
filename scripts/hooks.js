export function setupAnimationHooks() {
  Hooks.on("createChatMessage", createChatMessage);
}

async function createChatMessage(message, _info, userID) {
  if (userID !== game.user.id) return;
  if (message?.flags?.pf2e?.context?.type === "attack-roll") {
    handleAttackRoll(message);
  } else if (message?.flags?.pf2e?.context?.type === "skill-check") {
    handleSkillCheck(message);
  } else if (message?.flags?.pf2e?.context?.type === "damage-roll") {
    handleDamageRoll(message);
  } else if (message?.flags?.pf2e?.context?.type === "saving-throw") {
    handleSavingThrow(message);
  } else if (message?.flags?.pf2e?.context?.type === "perception-check") {
    handlePerceptionCheck(message);
  } else if (message?.flags?.pf2e?.context?.type === "damage-taken") {
    handleDamageApplied(message);
  } else if (["action", "spell"].includes(message?.flags?.pf2e?.origin?.type)) {
    handleActionUsedOrSpellCast(message);
  }
}

function handleAttackRoll(message) {}

function handleSkillCheck(message) {}

function handleDamageRoll(message) {}

function handleSavingThrow(message) {}

function handlePerceptionCheck(message) {}

function handleActionUsedOrSpellCast(message) {}

function handleDamageApplied(message) {}

function handleTemplatePlace() {}
