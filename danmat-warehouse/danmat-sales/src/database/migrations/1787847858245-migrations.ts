import { MigrationInterface, QueryRunner } from "typeorm";

export class Migrations1787847858245 implements MigrationInterface {
    name = 'Migrations1787847858245'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "payment_methods" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "costumer_id" uuid NOT NULL, "card_number" character varying(255) NOT NULL, "card_owner" character varying(255) NOT NULL, "secret" character varying(255), "exp_date" character varying(10) NOT NULL, CONSTRAINT "PK_5257e6be770ed97d224f0bacf30" PRIMARY KEY ("id", "costumer_id"))`);
        await queryRunner.query(`CREATE TABLE "order_details" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "order_id" uuid NOT NULL, "product_name" character varying(255) NOT NULL, "quantity" integer NOT NULL, "unit_price" numeric(10,2) NOT NULL, "product_id" uuid NOT NULL, "orderId" uuid, CONSTRAINT "PK_70f053f236ac9d49ce071eb262e" PRIMARY KEY ("id", "order_id"))`);
        await queryRunner.query(`CREATE TABLE "orders" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "total" numeric(10,2) NOT NULL, "items" jsonb NOT NULL, "costumer_id" uuid NOT NULL, CONSTRAINT "PK_710e2d4957aa5878dfe94e4ac2f" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "costumers" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "name" character varying(128) NOT NULL, "email" character varying(128) NOT NULL, "address" character varying(512) NOT NULL, "phone" character varying(50) NOT NULL, "password" character varying(255) NOT NULL, CONSTRAINT "UQ_aec2dd4a6e2532721c56bebe427" UNIQUE ("email"), CONSTRAINT "UQ_c3cbbb8e65f47fbed2860143843" UNIQUE ("phone"), CONSTRAINT "PK_235ef3b889390c91380dbba01fb" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "payment_methods" ADD CONSTRAINT "FK_311ec9623792ce0ac585d9c608f" FOREIGN KEY ("costumer_id") REFERENCES "costumers"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "order_details" ADD CONSTRAINT "FK_147bc15de4304f89a93c7eee969" FOREIGN KEY ("orderId") REFERENCES "orders"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "orders" ADD CONSTRAINT "FK_c76809e752bb6c6ee858a9ebc0d" FOREIGN KEY ("costumer_id") REFERENCES "costumers"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "orders" DROP CONSTRAINT "FK_c76809e752bb6c6ee858a9ebc0d"`);
        await queryRunner.query(`ALTER TABLE "order_details" DROP CONSTRAINT "FK_147bc15de4304f89a93c7eee969"`);
        await queryRunner.query(`ALTER TABLE "payment_methods" DROP CONSTRAINT "FK_311ec9623792ce0ac585d9c608f"`);
        await queryRunner.query(`DROP TABLE "costumers"`);
        await queryRunner.query(`DROP TABLE "orders"`);
        await queryRunner.query(`DROP TABLE "order_details"`);
        await queryRunner.query(`DROP TABLE "payment_methods"`);
    }

}
