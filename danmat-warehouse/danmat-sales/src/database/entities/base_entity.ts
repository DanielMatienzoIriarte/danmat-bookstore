import {
   BaseEntity,
   Column,
   PrimaryColumn,
} from 'typeorm';

abstract class BasicEntity extends BaseEntity {
   @PrimaryColumn({
      type: 'uuid',
      default: () => 'uuid_generate_v4()',
   })
   id: string;

   @Column({
    type: 'timestamp with time zone',
    default: () => 'CURRENT_TIMESTAMP',
    name: 'created_at',
  })
  created_at: Date;

  @Column({
    type: 'timestamp with time zone',
    default: () => 'CURRENT_TIMESTAMP',
    onUpdate: 'CURRENT_TIMESTAMP',
    name: 'updated_at',
  })
  updated_at: Date;
}

export default BasicEntity;
