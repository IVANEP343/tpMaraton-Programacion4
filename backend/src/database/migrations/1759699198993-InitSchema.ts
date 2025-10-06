import { MigrationInterface, QueryRunner } from "typeorm";

export class InitSchema1759699198993 implements MigrationInterface {
    name = 'InitSchema1759699198993'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "ciudades" ("id" int NOT NULL IDENTITY(1,1), "nombre" nvarchar(100) NOT NULL, CONSTRAINT "UQ_ciudad_nombre" UNIQUE ("nombre"), CONSTRAINT "PK_50ef0e3b41f5e7258dfe73840a3" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "atletas" ("id" int NOT NULL IDENTITY(1,1), "dni" int NOT NULL, "nombre" nvarchar(120) NOT NULL, "tiempo" nvarchar(10), "posicion" int NOT NULL, "ciudadId" int NOT NULL, CONSTRAINT "UQ_atleta_dni" UNIQUE ("dni"), CONSTRAINT "PK_209e4ca399219bce544fac44dec" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "atletas" ADD CONSTRAINT "FK_95c25c57721595a7df35f4f8bb5" FOREIGN KEY ("ciudadId") REFERENCES "ciudades"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "atletas" DROP CONSTRAINT "FK_95c25c57721595a7df35f4f8bb5"`);
        await queryRunner.query(`DROP TABLE "atletas"`);
        await queryRunner.query(`DROP TABLE "ciudades"`);
    }

}
