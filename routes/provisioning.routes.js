const express = require("express");
const router = express.Router();

const ProvisioningController = require("../controllers/enterprise.controller");

router.post( 
  "/provision",
  ProvisioningController.provisionEnterprise
);

router.post(
  "/allocate-programs",
  ProvisioningController.allocatePrograms
);

module.exports = router;