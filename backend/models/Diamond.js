import { DataTypes, Model } from "sequelize"
import sequelize from "../config/db.js"
import User from "./User.js"

class Diamond extends Model {
  toJSON() {
    const values = { ...this.get() }
    values._id = values.id
    if (values.addedByUser) {
      values.addedBy = values.addedByUser
      delete values.addedByUser
    }
    if (values.currentWorker) {
      values.currentWorkerId = values.currentWorker
      delete values.currentWorker
    }
    return values
  }
}

Diamond.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    diamondId: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    carat: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    color: {
      type: DataTypes.ENUM(
        "D",
        "E",
        "F",
        "G",
        "H",
        "I",
        "J",
        "K",
        "L",
        "M",
        "N",
        "O",
        "P",
        "Q",
        "R",
        "S",
        "T",
        "U",
        "V",
        "W",
        "X",
        "Y",
        "Z"
      ),
      allowNull: false,
    },
    clarity: {
      type: DataTypes.ENUM("FL", "IF", "VVS1", "VVS2", "VS1", "VS2", "SI1", "SI2", "I1", "I2", "I3"),
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM("in_stock", "approve_for_polish", "assigned", "done", "marketplace"),
      defaultValue: "in_stock",
    },
    currentWorkerId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      defaultValue: null,
      references: {
        model: "users",
        key: "id",
      },
    },
    price: {
      type: DataTypes.FLOAT,
      defaultValue: 0,
    },
    images: {
      type: DataTypes.JSON,
      defaultValue: [],
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    qrCode: {
      type: DataTypes.TEXT("long"),
      allowNull: true,
    },
    addedBy: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "users",
        key: "id",
      },
    },
  },
  {
    sequelize,
    modelName: "Diamond",
    tableName: "diamonds",
    timestamps: true,
  }
)

Diamond.belongsTo(User, { as: "addedByUser", foreignKey: "addedBy" })
Diamond.belongsTo(User, { as: "currentWorker", foreignKey: "currentWorkerId" })
User.hasMany(Diamond, { foreignKey: "addedBy" })
User.hasMany(Diamond, { foreignKey: "currentWorkerId" })

export default Diamond
