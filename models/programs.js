const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Program = sequelize.define(
  "programs",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },

    enterpriseId: {
      type: DataTypes.UUID,
      allowNull: false
    },

    programName: {
      type: DataTypes.STRING,
      allowNull: false
    },

    coordinatorName: {
      type: DataTypes.STRING,
      allowNull: false
    },

    coordinatorEmail: {
      type: DataTypes.STRING,
      allowNull: false
    },

    allocatedSlots: {
      type: DataTypes.INTEGER,
      allowNull: false
    },


    status: {
      type: DataTypes.ENUM(
        "ACTIVE",
        "SUSPENDED"
      ),
      defaultValue: "ACTIVE"
    }
  },
  {
    timestamps: true,
    underscored: true
  }
);

module.exports = Program;