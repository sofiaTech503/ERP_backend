import { DataTypes, Model } from "sequelize";

export class Venda extends Model {}

export const initVenda = (sequelize) => {
  Venda.init(
    {
      id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
      dataVenda: {
        type: DataTypes.DATE,
        field: "data_venda",
      },
      clienteId: {
        type: DataTypes.INTEGER,
        field: "cliente_id",
      },
      produtoId: {
        type: DataTypes.INTEGER,
        field: "produto_id",
      },
      quantidade: {
        type: DataTypes.INTEGER,
        field: "quantidade",
      },
      valorTotal: {
        type: DataTypes.FLOAT,
        field: "valor_total",
      },
    },
    {
      sequelize,
      modelName: "Venda",
      tableName: "vendas",
      timestamps: false,
    }
  );
};
