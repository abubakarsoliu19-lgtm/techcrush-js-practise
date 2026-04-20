function formatName(firstName, lastName) {
    const trimFirst = firstName.trim();
    const trimLast = lastName.trim();
    
    const formatFirst = trimFirst.charAt().toUpperCase() + trimFirst.slice(1).toLowerCase();
    const formatLast = trimLast.toUpperCase();

    return `${formatLast}, ${formatFirst}`;
    
}

console.log(formatName(" esther ", " ogbu "));