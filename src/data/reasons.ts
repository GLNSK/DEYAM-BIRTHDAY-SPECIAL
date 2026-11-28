const seeds = [
  'Your smile can rescue an ordinary day.', 'You make little moments feel important.', 'Your laugh is impossible not to love.',
  'You have a heart that cares deeply.', 'You make people feel included.', 'You are wonderfully, unapologetically you.',
  'You bring sunshine without even trying.', 'You make memories out of random plans.', 'You know how to make me laugh.',
  'You deserve every good thing coming your way.', 'You are stronger than you realise.', 'You keep finding reasons to hope.',
  'You make friendship feel like family.', 'You have your own special kind of magic.', 'You make boring days less boring.',
  'You listen with your whole heart.', 'You are brave in ways you may not notice.', 'Your dreams deserve a big stage.',
  'You make kindness look effortless.', 'You are a beautiful work in progress.'
]
const extras = [
  'You turn chaos into a funny story.', 'You make the people around you feel lucky.', 'You have a talent for brightening rooms.',
  'You are full of surprises.', 'You make simple things memorable.', 'You are someone worth celebrating.',
  'You bring comfort just by being there.', 'You are thoughtful in little ways.', 'You have a spark nobody can copy.',
  'You remind me not to take life too seriously.'
]
export const reasons = Array.from({ length: 100 }, (_, i) => seeds[i] ?? extras[(i - seeds.length) % extras.length] + ` (and reason #${i + 1} is still not enough!)`)
