// models/Clientes.js
import { DataTypes, Model } from "sequelize";

export class Cliente extends Model {}

export const initCliente = (sequelize) => {
  Cliente.init(
    {
      nome: { type: DataTypes.STRING, allowNull: false },
      email: { type: DataTypes.STRING, allowNull: false },
    },
    {
      sequelize,
      modelName: "Cliente",
      tableName: "clientes",
      timestamps: false,
    }
  );
};
