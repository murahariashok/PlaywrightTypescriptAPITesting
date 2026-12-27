import {test, expect} from '@playwright/test';

test('delete call test', async ({request}) => {

    const authdata = {username: 'admin', password: 'password123'};

    const authresponse = await request.post('https://restful-booker.herokuapp.com/auth', {headers: {'Content-Type': 'application/json'},
         data: authdata });
        
    const authresponsejson = await authresponse.json();
    // console.log(authresponsejson);
    const authtoken = authresponsejson.token ;
    console.log(authtoken)

    const bookingData = {
    "firstname" : "venky111",
    "lastname" : "namburi",
    "totalprice" : 20011,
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
    console.log('booking id :  ', bookingId);


    console.log("==============================================")
    const getidwrd = await request.get('https://restful-booker.herokuapp.com/bookng/'+bookingId);

    console.log(getidwrd.status());
    console.log(getidwrd.statusText());
    console.log("==============================================")


    const deletebooking = await request.delete('https://restful-booker.herokuapp.com/booking/'+bookingId, {
        headers:{'Content-Type': 'application/json', 'Cookie':'token='+authtoken} 
    });

    const delstatus = deletebooking.status();
    console.log(delstatus)
    console.log(deletebooking.statusText())

    console.log("*******************************")
    const getid = await request.get('https://restful-booker.herokuapp.com/booking/'+bookingId);

    console.log(getid.status());
    console.log(getid.statusText());




});