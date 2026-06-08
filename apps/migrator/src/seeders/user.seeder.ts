import { Seeder } from '@mikro-orm/seeder';
import type { EntityManager } from '@mikro-orm/postgresql';
import { randomUUID } from 'node:crypto';
import { UserEntity } from '@desafiov3/user';

export class UserSeeder extends Seeder {
  async run(em: EntityManager): Promise<void> {
    console.log('[UserSeeder]: Iniciando criação de usuários...');

    const users = [
      {
        name: 'Administrador',
        email: 'admin@desafiov3.com',
        emailVerified: true,
        image: null,
      },
      {
        name: 'Guilherme',
        email: 'guilherme@desafiov3.com',
        emailVerified: true,
        image: null,
      },
    ];

    for (const userData of users) {
      try {
        const existingUser = await em.findOne(UserEntity, {
          email: userData.email,
        });

        if (existingUser) {
          console.log(`ℹ Usuário ${userData.email} já existe. Pulando...`);

          continue;
        }

        const user = em.create(UserEntity, {
          id: randomUUID(),
          ...userData,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          autoCommit: false,
        });

        em.persist(user);
        await em.flush();

        console.log(`Usuário ${user.email} criado com sucesso.`);
      } catch (error: any) {
        console.error(
          `[UserSeeder] Erro ao criar usuário ${userData.email}:`,
          error.message,
        );
      }
    }

    console.log('[UserSeeder]: Finalizado.');
  }
}
