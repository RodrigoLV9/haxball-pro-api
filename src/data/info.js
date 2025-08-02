const users=[
    {
        uid:1,
        name:"RodrigoLV",
        goals:5,
        assist:7,
        cleanSheet:2,
        passes:90,
        mvp:9,
        exp:2,
        points:400,
        level:7,
        wins:7,
        losses:2,
        matchs:10,
        tempBans:7,
        kicks:10,
        bans:1,
        admin:false,
    }
]
const match=
    {
        id:1,
        players:23,
        mapName:"Pro x10",
        date:"20/07/2025",
        startTime:"13:23",
        duration:'7:00',
        formato:'7 mins, 7 goles',
        posessionTeam1:40,
        possesionTeam2:60,
        team1:[
            {
                name:'Hormonel Pepsi',
                uid:1,
                goals:1,
                asist:2,
                mvp:1,
                pointsObtain:80,
                expLevelObtain:20,
                gk:false,
                cleanSheet:1,
            }
        ],
        team2:[
            {
                name:'RodrigoLV',
                uid:1,
                goals:1,
                asist:2,
                mvp:1,
                pointsObtain:80,
                expLevelObtain:20,
                gk:true,
                cleanSheet:1,

            }
        ]
    }



const host={
    name:"PRO X10",
    version:"2.0",
    realease:"20/07/2025",
    lastUpdate:"21/07/2025",
    countUsers:300,

}
module.exports={users,match,host}