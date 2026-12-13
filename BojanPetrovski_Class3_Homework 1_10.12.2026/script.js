let parameterConverted;

function paramToType (param) {
    console.log(`"${param}" = ` + typeof param);
    return param;
}

parameterConverted = paramToType(null);
console.log(`The parameter "${parameterConverted}" was expected to be converted to "${typeof parameterConverted}"`);

parameterConverted = paramToType(true);
console.log(`The parameter "${parameterConverted}" was expected to be converted to "${typeof parameterConverted}"`);

parameterConverted = paramToType(1);
console.log(`The parameter "${parameterConverted}" was expected to be converted to "${typeof parameterConverted}"`);

parameterConverted = paramToType("parameter");
console.log(`The parameter "${parameterConverted}" was expected to be converted to "${typeof parameterConverted}"`);

parameterConverted = paramToType();
console.log(`The parameter "${parameterConverted}" was expected to be converted to "${typeof parameterConverted}"`);