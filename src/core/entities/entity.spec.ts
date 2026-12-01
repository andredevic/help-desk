import { Entity } from '@/core/entities/entity.js';
import { UniqueEntityId } from '@/core/entities/unique-entity-id.js';

interface EntityfakerProps {
  title: string;
  name: string;
}

class FakeEntity extends Entity<EntityfakerProps> {
  static create(props: EntityfakerProps, id?: UniqueEntityId) {
    const entity = new FakeEntity(props, id);

    return entity;
  }
}

describe('generating unique entity id', () => {
  it("should be able to generate an id when it doesn't exist", () => {
    const entity = FakeEntity.create({
      title: 'titulo',
      name: 'nome',
    });

    expect(entity.id.toValue().length).toBeGreaterThan(0);
  });

  it('should be able to return false in two differents id values', () => {
    const entity1 = FakeEntity.create({
      title: 'titulo',
      name: 'nome',
    });
    const entity2 = FakeEntity.create({
      title: 'titulo',
      name: 'nome',
    });

    expect(entity1.equals(entity2)).toBe(false);
  });

  it('should be able to return true in two equals id values', () => {
    const entity1 = FakeEntity.create({
      title: 'titulo',
      name: 'nome',
    });

    expect(entity1.equals(entity1)).toBe(true);
  });

  it('should be equal when two entities have the same id value', () => {
    const id1 = new UniqueEntityId('abc');
    const id2 = new UniqueEntityId('abc');

    const entity1 = FakeEntity.create({ title: 'titulo', name: 'nome' }, id1);
    const entity2 = FakeEntity.create({ title: 'titulo', name: 'nome' }, id2);

    expect(entity1.equals(entity2)).toBe(true);
  });
});
