const { Program } = require("../models");

const allocatePrograms = async (
  enterpriseId,
  accounts,
  transaction
) => {
  const createdPrograms = [];

  for (const account of accounts) {
    const program = await Program.create(
      {
        enterpriseId,

        programName: account.programName,

        coordinatorName: account.coordinatorName,

        coordinatorEmail: account.coordinatorEmail,

        allocatedSlots: account.allocatedSlots,

        status: "ACTIVE",
      },
      { transaction }
    );

    createdPrograms.push(program);
  }

  return createdPrograms;
};

module.exports = {
  allocatePrograms,
};