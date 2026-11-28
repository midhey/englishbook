import { basicNormalize, isAnswerCorrect, orderAnswers, wordOverlap } from '../src/lib/answers';

describe('answer checking', () => {
  it('ignores case, spaces and final punctuation', () => {
    expect(isAnswerCorrect('  She   GOES to school. ', ['She goes to school'])).toBe(true);
    expect(isAnswerCorrect('she goes to school!', ['She goes to school.'])).toBe(true);
  });

  it('treats contractions as full forms', () => {
    expect(isAnswerCorrect("don't", ['do not'])).toBe(true);
    expect(isAnswerCorrect('do not', ["don't"])).toBe(true);
    expect(isAnswerCorrect("I'm tired", ['I am tired'])).toBe(true);
    expect(isAnswerCorrect("they're", ['they are'])).toBe(true);
    expect(isAnswerCorrect("can't", ['cannot'])).toBe(true);
    expect(isAnswerCorrect('can not', ["can't"])).toBe(true);
    expect(isAnswerCorrect("won't", ['will not'])).toBe(true);
    expect(isAnswerCorrect("we've finished", ['we have finished'])).toBe(true);
    expect(isAnswerCorrect("she'll", ['she will'])).toBe(true);
  });

  it("resolves ambiguous 's and 'd", () => {
    expect(isAnswerCorrect("it's raining", ['it is raining'])).toBe(true);
    expect(isAnswerCorrect("she's been there", ['she has been there'])).toBe(true);
    expect(isAnswerCorrect("I'd go", ['I would go'])).toBe(true);
    expect(isAnswerCorrect("I'd gone", ['I had gone'])).toBe(true);
  });

  it('keeps possessive s', () => {
    expect(isAnswerCorrect("Tom's car", ['Tom is car'])).toBe(false);
    expect(isAnswerCorrect("Tom's car", ["Tom's car"])).toBe(true);
  });

  it('accepts smart apostrophes', () => {
    expect(isAnswerCorrect('don’t', ['do not'])).toBe(true);
  });

  it('rejects wrong and empty answers', () => {
    expect(isAnswerCorrect('goes', ['go'])).toBe(false);
    expect(isAnswerCorrect('   ', [''])).toBe(false);
    expect(isAnswerCorrect('does not', ["don't"])).toBe(false);
  });

  it('accepts any of several answers', () => {
    expect(isAnswerCorrect('lots of', ['a lot of', 'lots of'])).toBe(true);
  });

  it('treats hyphens and commas as spaces', () => {
    expect(basicNormalize('Well-known, isn’t it?')).toBe("well known isn't it");
    expect(isAnswerCorrect('Yes, I do', ['yes I do'])).toBe(true);
  });

  it('measures word overlap for speech', () => {
    expect(wordOverlap('I would like a cup of tea', "I'd like a cup of tea")).toBe(1);
    expect(wordOverlap('nice to meet you', 'nice to see you')).toBe(0.75);
  });
});

describe('order exercise answers', () => {
  it('accepts a fronted subordinate clause moved to the end', () => {
    const accepted = orderAnswers("If you don't hurry, you'll get wet.");
    expect(isAnswerCorrect("you'll get wet. If you don't hurry,", accepted)).toBe(true);
    expect(isAnswerCorrect("If you don't hurry, you'll get wet.", accepted)).toBe(true);
    expect(isAnswerCorrect("you'll hurry. If you don't get wet,", accepted)).toBe(false);
  });

  it('keeps explicit alternatives and leaves simple sentences alone', () => {
    expect(orderAnswers('Ask a member of staff for help.', ['x'])).toEqual(['Ask a member of staff for help.', 'x']);
  });
});
