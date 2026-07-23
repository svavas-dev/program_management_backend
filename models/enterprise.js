const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Enterprise = sequelize.define(
  "enterprises",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },

    billingRequestId: {
      type: DataTypes.UUID,
      allowNull: false,
      unique: true
    },

    enterpriseName: {
      type: DataTypes.STRING,
      allowNull: false
    },

    organizationType: {
      type: DataTypes.ENUM(
        "UNIVERSITY",
        "CORPORATE",
        "GOVERNMENT",
        "STARTUP",
        "NGO",
        "RESEARCH_INSTITUTE",
        "OTHER"
      ),
      allowNull: false
    },

    registrationNumber: {
      type: DataTypes.STRING
    },

    gstNumber: {
      type: DataTypes.STRING
    },

    moderatorName: {
      type: DataTypes.STRING,
      allowNull: false
    },

    moderatorEmail: {
      type: DataTypes.STRING,
      allowNull: false
    },

    contractDuration: {
      type: DataTypes.INTEGER,
      allowNull: false
    },

    billingCycle: {
      type: DataTypes.ENUM(
        "MONTHLY",
        "QUARTERLY",
        "HALF_YEARLY",
        "YEARLY"
      ),
      allowNull: false
    },

    status: {
      type: DataTypes.ENUM(
        "ACTIVE",
        "SUSPENDED",
        "EXPIRED"
      ),
      defaultValue: "ACTIVE"
    }
  },
  {
    timestamps: true,
    underscored: true
  }
);

module.exports = Enterprise;