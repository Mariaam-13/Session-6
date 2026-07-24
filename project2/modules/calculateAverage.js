function calculateAvrage(grade)
{
    let avrage = 0 ;
    for(let i = 0 ; i < grade.length ; i++)
    {
        avrage += grade[i] ;
    }   
    avrage = avrage/grade.length ;

    return avrage;

}

module.exports = calculateAvrage ;