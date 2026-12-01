import { UniqueEntityId } from '@/core/entities/unique-entity-id.js';

describe('generating unique entity id', () => {
  it("should be able to generate an id when it doesn't exist", () => {
    const id = new UniqueEntityId();

    expect(id.toValue().length).toBeGreaterThan(0);
  });

  it('should be able to generate a unique id', () => {
    const id = new UniqueEntityId();

    expect(id.equals(new UniqueEntityId())).toBe(false);
  });

  it('should be able to keep an existing id value', () => {
    const id = new UniqueEntityId('abc');

    expect(id.toValue()).toBe('abc');
  });

  it('should be able to compare two id values', () => {
    const id = new UniqueEntityId('abc');
    const id2 = new UniqueEntityId('abc');

    expect(id.equals(id2)).toBe(true);
  });

  it('should be able to diff two different id values', () => {
    const id = new UniqueEntityId('abc');
    const id2 = new UniqueEntityId('cde');

    expect(id.equals(id2)).toBe(false);
  });
});
