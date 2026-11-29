const calendar = document.getElementById('calendar');
const modal = document.getElementById('imageModal');
let field;
const title = document.getElementById('title');
const myModal = new bootstrap.Modal(modal);
let theme = calendar.dataset.theme

const listMusik = 
    [
        {day: '1', title: 'Auf der Vogelwiese', link:'https://open.spotify.com/embed/track/2UWL0Js3B6pY5aUlB1dcEZ?utm_source=generator&si=e03a840a9f214bbe'},
        {day: '2', title: 'Böhmischer Traum', link:'https://open.spotify.com/embed/track/2Gra5abgzOrtL8bxx3XDOm?utm_source=generator&si=681c53f19c8a42ca'},
        {day: '3', title: 'Alte Kameraden', link:'https://open.spotify.com/embed/track/67VJb9wa2SmKPvDRNv14gS?utm_source=generator&si=cb5f50c3e6db4b94'},
        {day: '4', title: 'Fliegermarsch', link:'https://open.spotify.com/embed/track/4nB1F8stNcgVBXoStqKJ3R?utm_source=generator&si=b39e046c93034d4e'}, 
        {day: '5', title: 'Jodler der Berge', link:'https://open.spotify.com/embed/track/4sbgL3gESvBF7byxJIwxaV?utm_source=generator&si=9f0be17c33904532'},
        {day: '6', title: 'Tochter Zion', link:'https://open.spotify.com/embed/track/7GX6TAbOx2ycTtGnsJtjl0?utm_source=generator&si=1191d22173c34315'},
        {day: '7', title: 'Böhmische Liebe', link:'https://open.spotify.com/embed/track/0QGg6Ctuf3AvyGXtO9wJMJ?utm_source=generator&si=39d2cbfb038e4c7f'},
        {day: '8', title: 'Bayerischer Defiliermarsch', link:'https://open.spotify.com/embed/track/53gnbdMCZHrbUM8867J7Fv?utm_source=generator&si=26f2bd04335248eb'},
        {day: '9', title: 'Schneeflöckchen, Weissröckchen', link:'https://open.spotify.com/embed/track/4xWXehhXrboBrvxXAqbAyi?utm_source=generator&si=a848aa111376481a'},
        {day: '10', title: 'Grüne Tannen', link:'https://open.spotify.com/embed/track/6Rf5bpKjzvWdDj2dU7c834?utm_source=generator&si=c55fffd389014a99'},
        {day: '11', title: 'Bella Ciao', link:'https://open.spotify.com/embed/track/7F71zXajIOpOi4z9blmvAa?utm_source=generator&si=48c5a6643576432c'},
        {day: '12', title: 'Schneekristalle', link:'https://open.spotify.com/embed/track/4f2rQOX5cfElL6LWs9w7ag?utm_source=generator&si=9cf7be397a1a4b03'},
        {day: '13', title: "Es ist ein Ros' entsprungen", link:'https://open.spotify.com/embed/track/4uJ9zP4Qxt1sPWP0sz8tAx?utm_source=generator&si=4d9a203956954759'},
        {day: '14', title: 'Dahoam is Dahoam', link:'https://open.spotify.com/embed/track/5rrQ2o561G3N4n7Fhkby48?utm_source=generator&si=62620cb1073b4fd8'},
        {day: '15', title: 'Gott mit dir, du Land der Bayern', link:'https://open.spotify.com/embed/track/4KfyQReaZw9UK05gNLF6W5?utm_source=generator&si=4c1a5a4a93dc42ac'},
        {day: '16', title: 'Leise rieselt der Schnee', link:'https://open.spotify.com/embed/track/5XyWnqOc6UAdcE20vkcF4f?utm_source=generator&si=222de783a635445a'},
        {day: '17', title: 'Dem Land Tirol die Treue', link:'https://open.spotify.com/embed/track/7IbkX8xZe1oRhm7bffTSLL?utm_source=generator&si=8104e947786a4530'},
        {day: '18', title: '3 Haselnüsse für Aschenbrödel', link:'https://open.spotify.com/embed/track/2IMKeGQitBiNyrCyC1Frgs?utm_source=generator&si=088b90fd28ee4a3c'},
        {day: '19', title: 'Die Gedanken sind frei', link:'https://open.spotify.com/embed/track/2PioVNqVkJnkKJNlVCrf0y?utm_source=generator&si=4c62e6c4eb4b4410'},
        {day: '20', title: 'In der Weihnachtsbäckerei', link:'https://open.spotify.com/embed/track/5RxYjZmEaCYgYZ5Yht7Xc7?utm_source=generator&si=961504214a7c4c2d'},
        {day: '21', title: 'Märchenwalzer', link:'https://open.spotify.com/embed/track/1HdA7Ln0p0GImPdHwzQj02?utm_source=generator&si=917c8c1089d04f07'},
        {day: '22', title: 'Oh du fröhliche',link:'https://open.spotify.com/embed/track/0qeHqtIOMGK0nViz5ZxM1R?utm_source=generator&si=341ac78e4e514c1f'},
        {day: '23', title: 'Süßer die Glocken nie klingen', link:'https://open.spotify.com/embed/track/17RpilnWcFQl3Fqh6kBo84?utm_source=generator&si=a3af1b8f1b6c430f'},
        {day: '24', title: 'Stille Nacht', link:'https://open.spotify.com/embed/track/3h4w5f6c0jpT6obFfGRChm?utm_source=generator&si=f8cbc9a4fbca4113'},
    ]

const listBirds=[
    {day: '1', bird:'Rotkehlchen', sound:'https://xeno-canto.org/sounds/uploaded/NXQKEWVNBN/XC1103998-2026-04-27c.mp3', image:'https://cdn.pixabay.com/photo/2025/01/26/20/33/robin-9361610_1280.jpg'},
    {day: '2', bird:'Grünspecht', sound:'https://xeno-canto.org/sounds/uploaded/NXQKEWVNBN/XC1056608-2025-11-18a.mp3', image:'https://cdn.pixabay.com/photo/2022/12/18/15/08/bird-7663645_1280.jpg'},
    {day: '3', bird:'Buchfink', sound:'https://xeno-canto.org/sounds/spectrograms/GFFPYTKNKZ/992482/audio.mp3', image:'https://cdn.pixabay.com/photo/2016/05/27/18/31/chaffinch-1420407_1280.jpg'},
    {day: '4', bird:'Singdrossel', sound:'https://xeno-canto.org/sounds/uploaded/BJAXFFKOML/XC732177-Grivemusicienne_15062022_jullouvilletourbieredescentverg%C3%A9es_22h30%20cri%20alarme%20pos%C3%A9.mp3', image:'https://cdn.pixabay.com/photo/2023/04/22/22/58/bird-7944578_1280.jpg'},
    {day: '5', bird:'Blaumeise', sound:'https://xeno-canto.org/sounds/uploaded/BJAXFFKOML/XC707390-Mesangebleue_15052021_carollesparkingvauban%20chant%20pos%C3%A9.mp3', image:'https://cdn.pixabay.com/photo/2022/02/16/14/47/bird-7016926_1280.jpg'},
    {day: '6', bird:'Feldsperling', sound:'https://xeno-canto.org/sounds/uploaded/BJAXFFKOML/XC776832-Moineau-Friquet-ad-alerte-2706-14h20.mp3', image:'https://cdn.pixabay.com/photo/2024/05/24/19/06/bird-8785666_1280.jpg'},
    {day: '7', bird:'Hausrotschwanz', sound:'https://xeno-canto.org/sounds/uploaded/UVZCOYYCLV/XC815660-XC-Rougequeue-noir.mp3', image:'https://cdn.pixabay.com/photo/2017/03/22/11/42/bird-2164739_1280.jpg'},
    {day: '8', bird:'Ringeltaube', sound:'https://xeno-canto.org/sounds/uploaded/BJAXFFKOML/XC1107845-Pigeon-ramier-Courtils-27-mars-26-a%CC%80-6h40.mp3', image:'https://cdn.pixabay.com/photo/2020/09/12/18/18/collared-5566393_1280.jpg'},
    {day: '9', bird:'Bachstelze', sound:'https://xeno-canto.org/sounds/uploaded/BJAXFFKOML/XC1100607-XC1100607%20-%20White%20Wagtail%20-%20Motacilla%20alba.mp3', image:'https://cdn.pixabay.com/photo/2026/09/28/01/59/01-59-11-762_1280.jpg'},
    {day: '10', bird:'Gimpel/ Dompfaff', sound:'https://xeno-canto.org/sounds/uploaded/BJAXFFKOML/XC707664-Bouvreuilpivoine_271021_carollesvauban_10h56.mp3', image:'https://cdn.pixabay.com/photo/2015/05/07/21/30/bird-757222_1280.jpg'},
    {day: '11', bird:'Mehlschwalbe', sound:'https://xeno-canto.org/sounds/uploaded/BJAXFFKOML/XC818518-XC818518%20-%20Common%20House%20Martin%20-%20Delichon%20urbicum.mp3', image: 'https://cdn.pixabay.com/photo/2026/08/12/08/07/08-07-26-329_1280.jpg'},
    {day: '12', bird:'Zilpzalp', sound:'https://xeno-canto.org/sounds/uploaded/BJAXFFKOML/XC1182693-Pouillot-ve%CC%81loce-ab-11-09-26-12h47-Manet.mp3', image:'https://cdn.pixabay.com/photo/2021/06/10/22/19/chiffchaff-6327160_1280.jpg'},
    {day: '13', bird:'Mönchsgrasmücke', sound:"https://xeno-canto.org/sounds/uploaded/BJAXFFKOML/XC919268-XC919268%20-%20Eurasian%20Blackcap%20-%20Sylvia%20atricapilla.mp3", image:'https://cdn.pixabay.com/photo/2025/09/16/14/57/bird-9837991_1280.jpg'},
    {day: '14', bird:'Grünfink', sound:'https://xeno-canto.org/sounds/uploaded/WYRMCTPCIX/XC1152352-verdier-d-europe-03072026-2.mp3', image:'https://cdn.pixabay.com/photo/2021/06/20/20/24/bird-6351938_1280.jpg'},
    {day: '15', bird:'Blaukehlchen', sound:'https://xeno-canto.org/sounds/uploaded/HOZNYNKCQF/XC897648-_By_Date_2024-04-16_Bla%CC%8Ahake_Bla%CC%8Ahake-82-2024-04-16-birdnet-RTSP_1-13_53_46.mp3', image:'https://cdn.pixabay.com/photo/2022/03/18/19/09/blue-throat-7077261_1280.jpg'},
    {day: '16', bird:'Kohlmeise', sound:'https://xeno-canto.org/sounds/uploaded/GFFPYTKNKZ/XC991062-23-04-2025-11-29-am.mp3', image:'https://cdn.pixabay.com/photo/2023/04/24/15/06/great-tit-7948318_1280.jpg'},
    {day: '17', bird:'Kleiber', sound:'https://xeno-canto.org/sounds/uploaded/NXQKEWVNBN/XC1093051-2026-04-01c.mp3', image:'https://cdn.pixabay.com/photo/2023/03/25/15/34/bird-7876247_1280.jpg'},
    {day: '18', bird:'Zaunkönig', sound:'https://xeno-canto.org/sounds/uploaded/WYRMCTPCIX/XC1148550-troglo-.mp3', image:'https://cdn.pixabay.com/photo/2023/05/10/18/05/eurasian-wren-7984650_1280.jpg'},
    {day: '19', bird:'Haussperling/ Spatz', sound:'https://xeno-canto.org/sounds/uploaded/HAWZHWKTDL/XC1195666-20230904_18h13_DSC_6466_house_sparrow_amp15.mp3', image:'https://cdn.pixabay.com/photo/2021/06/01/07/03/sparrow-6300790_1280.jpg'},
    {day: '20', bird:'Turmfalke', sound:'https://xeno-canto.org/sounds/uploaded/NXQKEWVNBN/XC1153609-2026-07-05.mp3', image:'https://cdn.pixabay.com/photo/2022/12/14/05/11/hawk-7654633_1280.jpg'},
    {day: '21', bird:'Amsel', sound:'https://xeno-canto.org/sounds/uploaded/KDMKZNBBXS/XC1101443-eurasian-blackbird.mp3', image:'https://cdn.pixabay.com/photo/2020/12/06/21/15/blackbird-5810073_1280.jpg'},
    {day: '22', bird:'Eichelhäher', sound:'https://xeno-canto.org/sounds/uploaded/BJAXFFKOML/XC707403-Geaideschenes_091121_carollesvauban_8h32.mp3', image:'https://cdn.pixabay.com/photo/2014/11/28/01/01/jay-548381_1280.jpg'},
    {day: '23', bird:'Elster', sound:'https://xeno-canto.org/sounds/uploaded/BJAXFFKOML/XC1042768-PIE-bavarde-18-juillet-2025-Vains.mp3', image:'https://cdn.pixabay.com/photo/2019/05/19/02/11/magpie-4213075_1280.jpg'},
    {day: '24', bird:'Girlitz', sound:'https://xeno-canto.org/sounds/uploaded/BJAXFFKOML/XC1195449-Serin-cini-28-oct-26-10h-Carolles.mp3', image:'https://cdn.pixabay.com/photo/2016/04/18/22/26/bird-1337645_1280.jpg'},
    
]

for(let i = 1; i <= 24; i++){
    calendar.innerHTML += `<div class="door col" id=${i}>${i}</div>`;
}


let doors = Array.from(document.getElementsByClassName('door'));
   

let show = (e) =>{
    let id = Number(e.target.id);
    let today = new Date("2026-12-16");
    //let open = new Date(2026, 11, id); // !!!ÄNDERN

    if (id == today.getDate()){
        let list;
        if (theme=='music'){
            field = document.getElementById('modal-body')
            list = listMusik;
              title.innerText = `${id}. Dezember - ${list[id-1]['title']}`;
        
            field.innerHTML = `<iframe data-testid="embed-iframe" style="border-radius:12px" src="${list[id-1]['link']}" width="100%" height="152" frameBorder="0" allowfullscreen="" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>`;
           

        }else if(theme=='birds'){
            list = listBirds;
            field= document.getElementById('bird-audio');
            let image = document.getElementById('bird-image')
            image.innerHTML='';
            title.innerText = `${id}. Dezember`;
            field.innerHTML= `<audio controls src="${list[id-1]['sound']}"></audio>`

            let imageBtn = document.getElementById('image-btn');
            let revealBtn = document.getElementById('reveal-btn')

            imageBtn.addEventListener('click', ()=>{
                image.innerHTML=`<img src="${list[id-1]['image']}">`
                imageBtn.style.display = 'none';
                })

            revealBtn.addEventListener('click',()=>{
                document.getElementById('lösung').innerText=list[id-1]['bird'];
                revealBtn.style.display='none'
            })

        }

      
    
        myModal.show();

}}


modal.addEventListener('hidden.bs.modal', () => {
    document.getElementById('modal-body').innerHTML = '';
    document.getElementById('bird-audio').innerHTML = '';
    document.getElementById('bird-image').innerHTML = '';
});

// document.querySelectorAll('.modal').forEach(modal => {
//     modal.addEventListener('hidden.bs.modal', () => {
//         modal.querySelectorAll('audio').forEach(audio => {
//             audio.pause();
//             audio.currentTime = 0;
//         });
//     });
// });



doors.forEach((d)=>{
    d.addEventListener('click', show);
})

