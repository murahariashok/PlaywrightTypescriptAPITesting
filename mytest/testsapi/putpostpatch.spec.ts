import {test, expect} from '@playwright/test';

test('post call test', async ({request}) => {

    const authdata = {username: 'admin', password: 'password123'};

    const authresponse = await request.post('https://restful-booker.herokuapp.com/auth', {headers: {'Content-Type': 'application/json'},
         data: authdata });
        
    const authresponsejson = await authresponse.json();
    // console.log(authresponsejson);
    const authtoken = authresponsejson.token ;
    console.log(authtoken)

    const bookingData = {
    "firstname" : "venky",
    "lastname" : "namburi",
    "totalprice" : 2000,
    "depositpaid" : true,
    "bookingdates" : {
        "checkin" : "2019-01-01",
        "checkout" : "2019-02-02"
    },
    "additionalneeds" : "Breakfast"
    }


    const bookingres = await request.post('https://restful-booker.herokuapp.com/booking', {
        headers:{'Content-Type': 'application/json'}, data : bookingData 
    });

    const bookingjson =  await bookingres.json();
    console.log(bookingjson);
    const bookingId = bookingjson.bookingid ;
    // console.log(bookingId)

    const updatebookingData = {
    "firstname" : "venkatesh",
    "lastname" : "namburi",
    "totalprice" : 2000,
    "depositpaid" : true,
    "bookingdates" : {
        "checkin" : "2019-01-01",
        "checkout" : "2019-02-02"
    },
    "additionalneeds" : "biriyani"
    }


    const putresponse = await request.put('https://restful-booker.herokuapp.com/booking/'+bookingId,
        {headers : {'Content-Type': 'application/json', 'Accept' : ' application/json', 'Cookie':'token='+authtoken},
         data:updatebookingData});

    const updateresponsjson = await putresponse.json();
    console.log(updatebookingData);



});
