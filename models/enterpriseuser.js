const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const EnterpriseUser = sequelize.define(
  "enterprise_users",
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

    programId: {
      type: DataTypes.UUID,
      allowNull: false
    },

    iamUserId: {
      type: DataTypes.UUID,
      allowNull: false,
      unique: true
    },

    role: {
      type: DataTypes.ENUM(
        "MODERATOR",
        "SCHOOL_MANAGEMENT",
        "VC_PROVC",
        "ADMIN",
        "REGISTRAR",
        "DEAN_DIRECTORS",
        "PROGRAM_MANAGER",
        "HODs",
        "FACULTY_MENTORS"
      ),
      allowNull: false
    }, 
 
    status: {
      type: DataTypes.ENUM(
        "INVITED",
        "ACTIVE",
        "SUSPENDED",
        "REMOVED"
      ),
      defaultValue: "ACTIVE"
    },

    joinedAt: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW
    }
  },
  {
    timestamps: true,
    underscored: true
  }
);

module.exports = EnterpriseUser;