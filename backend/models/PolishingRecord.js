import { DataTypes, Model } from "sequelize"
import sequelize from "../config/db.js"
import User from "./User.js"
import Diamond from "./Diamond.js"

class PolishingRecord extends Model {
  toJSON() {
    const values = { ...this.get() }
    values._id = values.id
    if (values.diamond) {
      values.diamondId = values.diamond
      delete values.diamond
    }
    if (values.employee) {
      values.employeeId = values.employee
      delete values.employee
    }
    if (values.manager) {
      values.managerId = values.manager
      delete values.manager
    }
    return values
  }
}

PolishingRecord.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    recordId: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    diamondId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "diamonds",
        key: "id",
      },
    },
    employeeId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "users",
        key: "id",
      },
    },
    managerId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "users",
        key: "id",
      },
    },
    startDate: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
    endDate: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    perPolishPrice: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM("assigned", "in_progress", "completed"),
      defaultValue: "assigned",
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: "PolishingRecord",
    tableName: "polishing_records",
    timestamps: true,
  }
)

PolishingRecord.belongsTo(Diamond, { as: "diamond", foreignKey: "diamondId" })
PolishingRecord.belongsTo(User, { as: "employee", foreignKey: "employeeId" })
PolishingRecord.belongsTo(User, { as: "manager", foreignKey: "managerId" })
Diamond.hasMany(PolishingRecord, { foreignKey: "diamondId" })
User.hasMany(PolishingRecord, { foreignKey: "employeeId" })
User.hasMany(PolishingRecord, { foreignKey: "managerId" })

export default PolishingRecord
