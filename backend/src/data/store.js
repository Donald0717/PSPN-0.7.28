const rounds = [];
let roundIdCounter = 1;
let betIdCounter = 1;

const createRound = ({ title, closesAt }) => {
  const round = {
    id: roundIdCounter++,
    title,
    closesAt,
    status: "open",
    createdAt: new Date().toISOString(),
    bets: [],
  };

  rounds.push(round);
  return round;
};

const listRounds = () => rounds;

const getRoundById = (roundId) => rounds.find((round) => round.id === roundId);

const placeBet = ({ roundId, player, amount, side }) => {
  const round = getRoundById(roundId);
  if (!round) {
    return null;
  }

  if (round.status !== "open") {
    return { error: "Round is not open for betting" };
  }

  const bet = {
    id: betIdCounter++,
    player,
    amount,
    side,
    createdAt: new Date().toISOString(),
  };

  round.bets.push(bet);
  return bet;
};

createRound({
  title: "Sample UFC Round",
  closesAt: new Date(Date.now() + 1000 * 60 * 60).toISOString(),
});

module.exports = {
  createRound,
  listRounds,
  getRoundById,
  placeBet,
};
