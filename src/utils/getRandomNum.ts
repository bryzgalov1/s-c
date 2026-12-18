const getRandomNum = (min: number, max: number) => {
    const random = Math.random(); // 0 - 0.999

    const num = random * (max - min + 1);

    const numFloor = Math.floor(num);

    return numFloor + min;
};

export default getRandomNum;
