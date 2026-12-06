const validateTask = require('../lib/validateTask');

describe('validateTask (unit)', () => {
  test('accepts a valid title', () => {
    expect(validateTask({ title: 'Patch web server' })).toEqual([]);
  });

  test('rejects a missing title', () => {
    expect(validateTask({})).toContain('title is required');
  });

  test('rejects a blank title', () => {
    expect(validateTask({ title: '   ' })).toContain('title is required');
  });

  test('rejects a title over 100 characters', () => {
    expect(validateTask({ title: 'x'.repeat(101) }))
      .toContain('title must be 100 characters or fewer');
  });
});