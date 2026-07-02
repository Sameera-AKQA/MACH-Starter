import { isFirstRow, isThreeColumn } from './Features'

describe('isThreeColumn', () => {
  it.each([
    [1, 0, false],
    [2, 0, false],
    [2, 1, false],
    [3, 0, true],
    [3, 1, true],
    [3, 2, true],
    [6, 5, false],
    [7, 5, true],
  ])('when length is %s and index is %s, returns %s', (length, index, expected) =>
    expect(isThreeColumn(length, index)).toBe(expected),
  )
})

describe('isFirstRow', () => {
  it.each([
    [1, 0, true],
    [2, 0, true],
    [2, 1, true],
    [3, 0, true],
    [3, 1, true],
    [3, 2, true],
    [4, 0, true],
    [4, 1, true],
    [4, 2, false],
    [4, 3, false],
    [5, 0, true],
    [5, 1, true],
    [5, 2, false],
    [5, 3, false],
    [5, 4, false],
  ])('when length is %s and index is %s, returns %s', (length, index, expected) =>
    expect(isFirstRow(length, index)).toBe(expected),
  )
})
