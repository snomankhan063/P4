const getSleepHours = (day) => {
  switch (day) {
    case 'monday':
      return 8;
    case 'tuesday':
      return 7;
    case 'wednesday':
      return 8;
    case 'thursday':
      return 5;
    case 'friday':
      return 8;
    case 'saturday':
      return 7;
    case 'sunday':
      return 8;
    default:
      return 0;
  }
};

const getActualSleepHours = () => {
  return (
    getSleepHours('monday') +
    getSleepHours('tuesday') +
    getSleepHours('wednesday') +
    getSleepHours('thursday') +
    getSleepHours('friday') +
    getSleepHours('saturday') +
    getSleepHours('sunday')
  );
};

const getIdealSleepHours = () => {
  let idealHours = 8;
  return idealHours * 7;
};

const calculateSleepDebt = () => {
  const actualSleepHours = getActualSleepHours();
  const idealSleepHours = getIdealSleepHours();

  console.log("Actual Sleep:", actualSleepHours);
  console.log("Ideal Sleep:", idealSleepHours);

  if (actualSleepHours === idealSleepHours) {
    console.log("You've got the perfect amount of sleep!");
  } 
  else if (actualSleepHours > idealSleepHours) {
    console.log(
      "You slept " +
      (actualSleepHours - idealSleepHours) +
      " extra hours this week."
    );
  } 
  else {
    console.log(
      "You should get some rest. You slept " +
      (idealSleepHours - actualSleepHours) +
      " hours less than required this week."
    );
  }
};

// Start program
calculateSleepDebt();