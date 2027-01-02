const WA='919495795304';
const IDEA_WA='919495795304';                      // WhatsApp number that receives 'Share Your Idea' messages (91 + number)
const SHOW_PRICE_IN_ORDER=false;                   // false = price is NOT sent in the WhatsApp message
const LOGO='';                                     // optional logo data URL

/* ===== Flower letter images: images/flowers/A.png ... Z.png (falls back to drawn SVG) ===== */
const FLOWER_DIR='images/flowers/';
const PKSRC={};                                    // filled below: Pick Flowers image paths (P01...P46)
const flowerSrc=L=>PKSRC[L]||`${FLOWER_DIR}${L}.png`;

/* ===== Image helper ===== */
const U=id=>/^(images\/|https?:|data:)/i.test(id)
  ? encodeURI(id)
  : `https://images.unsplash.com/${id}?auto=format&fit=crop&w=600&q=70`;

const absImg=s=>{
  if(!s||/^data:/i.test(s))return '';
  try{return new URL(s,location.href).href.split('?')[0]}catch(e){return s}
};

/* ===== PRODUCTS: [name, price, image, instagramLink (optional)] =====
   ITEM CODES are made automatically (BG001, DL001 ...). Add NEW products at the END of a category. */
const C = {
    'Bags': [
        '👜',
        'images/Screenshot 2026-11-26 222106.png',
        [
            ['Cute Puppy or Cat Handbag', 500, 'images/Screenshot 2026-11-26 222139.png', 'https://www.instagram.com/crochet_farm_/reel/DZPAV_Zx6-7/'],
            ['Ocean Theme Bag', 650, 'images/Screenshot 2026-11-26 143316.png', 'https://www.instagram.com/crochet_farm_/reel/DgJfiRGxwBB/'],
            ['Simple Pink Flower Handbag', 450, 'images/Screenshot 2026-11-26 143420.png'],
            ['Simple Blue Flower Handbag', 450, 'images/Screenshot 2026-11-26 221939.png'],
            ['Red Rose Handbag', 650, 'images/Screenshot 2026-11-26 143348.png'],
            ['Adjustable Sunflower Handbag', 500, 'images/Screenshot 2026-11-26 222029.png', 'https://www.instagram.com/crochet_farm_/reel/DcFqjQzR1LT/'],
            ['Pink and White Rose Handbag', 650, 'images/Screenshot 2026-11-26 222048.png', 'https://www.instagram.com/crochet_farm_/reel/DdOCI7WxP3-/'],
            ['Cute White Cherry Handbag', 500, 'images/Screenshot 2026-11-26 222106.png', 'https://www.instagram.com/crochet_farm_/reel/DY3a6xSxLgL/'],
            ['Sunflower Beach Vibe Side Sling Bag', 500, 'images/Screenshot 2026-11-26 222207.png'],
            ['Brown and Cream Side Sling Bag', 500, 'images/Screenshot 2026-11-26 222247.png', 'https://www.instagram.com/crochet_farm_/reel/DZj5uYGR37v/'],
            ['Makeup Bag', 300, 'images/Screenshot 2026-11-26 222307.png', 'https://www.instagram.com/crochet_farm_/reel/DW0Gm7akTtq/'],
            ['Small Sunflower Handbag', 280, 'images/Screenshot 2026-11-26 222332.png', 'https://www.instagram.com/crochet_farm_/reel/DV5GQbOkZ5l/'],
            ['Small Purple Bow and Cream Handbag', 280, 'images/Screenshot 2026-11-26 222351.png', 'https://www.instagram.com/crochet_farm_/reel/DcDmj06R2fW/'],
            ['Rose Bouquet Pouch', 650, 'images/Screenshot 2026-11-26 222413.png']
        ]
    ],

    'Dolls': [
        '🧸',
        'images/642307025_17913476802335634_2146766462125871722_n.jpg',
        [
             ['BatMan Doll', 175, 'images/01_batman.jpg'],
                ['SuperMan Doll', 175, 'images/02_superman.jpg'],
                 ['pink Bear', 175, 'images/08_pink_bear.jpg'],
                     ['Blue Plushy', 175, 'images/16_blue_plush_in_box.jpg'],              
            ['Spider-Man Web Doll', 175, 'images/731736068_17934790494335634_1615281539882912553_n.jpg', 'https://www.instagram.com/crochet_farm_/reel/DaXNOFYRzGZ/'],
            ['Reversible Doll', 280, 'images/654374965_17916512121335634_5261987899134523572_n.jpg', 'https://www.instagram.com/crochet_farm_/reel/DWCFC4jEf_r/'],
            ['Reversible Octopus', 280, 'images/624945774_3767245713582679_6953569543869063161_n.jpg', 'https://www.instagram.com/crochet_farm_/reel/DUKnC9gEWiy/'],
            ['Rose Reversible Doll', 320, 'images/655832799_17917869639335634_8810073497531002002_n.jpg', 'https://www.instagram.com/crochet_farm_/reel/DWSpQp8kZDb/'],
            ['Cute Panda (Small Size)', 175, 'images/641315413_17912852325335634_8123496702054294214_n.jpg'],
            ['Cute Minion Doll (Small Size)', 175, 'images/642307025_17913476802335634_2146766462125871722_n.jpg'],
            ['Mr. Bean Doll', 350, 'images/639530704_1280475197470714_230306235479076189_n.jpg','https://www.instagram.com/crochet_farm_/reel/DVAxXUDEZ7N/'],
          
            ['Cute Minion Car Hanging Doll (Small Size)', 175, 'images/642855859_1596002024943080_3453125178306043944_n.jpg', 'https://www.instagram.com/crochet_farm_/reel/DVdHNW2EazU/'],
            ['Cute Tweety Doll', 280, 'images/Screenshot 2026-11-26 143203.png', 'https://www.instagram.com/crochet_farm_/reel/Dchu1zJR3M5/'],
            ['Spider-Gwen Doll', 175, 'images/747807743_17936856855335634_1808088059662284116_n.jpg'],
            ['Pikachu Doll', 175, 'images/645688724_17914503348335634_7445612514969575192_n.jpg'],
            ['Cute Bubbu Doll', 175, 'images/04_panda.jpg'],
            ['Penguin (Small Size)', 150, 'images/650210431_17915161872335634_332406066369351973_n.jpg'],
            ['Little Krishna Doll', 200, 'images/656290204_17918634423335634_548779099766071585_n.jpg'],
            ['Little Ganapathi Doll', 200, 'images/Screenshot 2026-11-26 142455.png'],
            ['Blue Elephant Doll (Medium Size)', 280, 'images/Screenshot 2026-11-26 142338.png'],
            ['Grey Elephant Doll (Medium Size)', 280, 'images/757201971_17938782681335634_3431606544981723826_n.jpg'],
            ['Cute Rabbit Doll (Medium Size)', 280, 'images/743288806_17937579594335634_3683248788743020536_n.jpg'],
            ['Wolverine Doll', 240, 'images/Screenshot 2026-11-26 143224.png', 'https://www.instagram.com/crochet_farm_/reel/DcYOr4ORUQD/'],
            ['Grogu Doll', 240, 'images/Screenshot 2026-11-26 143239.png', 'https://www.instagram.com/crochet_farm_/reel/DcYOr4ORUQD/'],
             
          
         
            
            
        ]
    ],

    'Keychains': [
        '🔑',
        'images/902286121_17957461668335634_1388684164219007664_n.jpg',
        [
            ['Cute SpongeBob', 150, 'images/WhatsApp Image 2027-01-02 at 12.13.33 PM-348x464.jpg'],
            ['Cute Patrick Star', 150, 'images/WhatsApp Image 2027-01-02 at 12.13.33 PM (1)-960x1280.jpg'],
            ['Cute judy Hoops', 175, 'images/WhatsApp Image 2027-01-02 at 5.29.31 PM-348x464.jpg'],
            ['Cute Nick Wilde', 175, 'images/WhatsApp Image 2027-01-02 at 5.29.43 PM-362x483.jpg'],
             ['Cute Bunny with Flower', 120, 'images/03_bunny_keychain.jpg'],

              ['Cute chick with Heart', 120, 'images/05_bird_with_heart.jpg'],
              ['lamb', 100, 'images/07_lamb.jpg'],
                ['Star Keychain', 80, 'images/09_star_keychain.jpg'],
                 ['yellow chick', 120, 'images/06_yellow_chick_keychain.jpg'],
                    ['Cute Koala bunny', 120, 'images/14_koala.jpg'],
                    ['Purple chick', 150, 'images/19_lilac_chick.jpg'],     
             ['Cute Christmas Chick Keychain ', 150, 'images/compressed_WhatsApp Image 2026-12-05 at 2.59.48 PM.jpeg'],
            ['Green Hat Duck Keychain', 150, 'images/WhatsApp Image 2026-11-26 at 10.17.34 PM.jpeg'],
            ['Spider-Man Keychain', 100, 'images/902286121_17957461668335634_1388684164219007664_n.jpg'],
            ['Blue Hat Duck Keychain', 150, 'images/WhatsApp Image 2026-11-26 at 10.17.35 PM.jpeg'],
            ['Hello Kitty Keychain', 150, 'images/WhatsApp Image 2026-11-26 at 10.17.36 PM.jpeg'],
            ['Pink Bunny Keychain', 150, 'images/WhatsApp Image 2026-11-26 at 10.17.37 PM.jpeg'],
            ['Watermelon Bunny Keychain', 150, 'images/WhatsApp Image 2026-11-26 at 10.17.41 PM.jpeg'],
            ['Grapes Duck Keychain', 150, 'images/WhatsApp Image 2026-11-26 at 10.17.38 PM.jpeg'],
            ['Orange Duck Keychain', 150, 'images/WhatsApp Image 2026-11-26 at 10.17.39 PM.jpeg'],
            ['Sunflower Keychain', 80, 'images/Screenshot 2026-11-28 153803.png'],
            ['Car Keychain', 80, 'images/Screenshot 2026-11-26 142524.png'],
            ['Blue Small Elephant Keychain', 150, 'images/752682109_17938089504335634_3589142619659566871_n.jpg'],
            ['Cute Pair of Bunny Keychains', 280, 'images/710280207_17929086687335634_2443746602375042614_n.jpg'],
            ['Cute Rabbit Keychain (Pink Bow)', 150, 'images/700971156_17926529172335634_7373329822979228416_n.jpg'],
            ['Cute Chick Keychain', 120, 'images/670548806_1674438516896580_7702338858813522321_n.jpg'],
            ['Cute Tortoise Keychain', 80, 'images/656283225_17917228614335634_8089014216827064768_n.jpg', 'https://www.instagram.com/crochet_farm_/reel/DWJ02q6kX-B/'],
            ['Ring Holder Keychain', 120, 'images/Screenshot 2026-11-27 214746.png', 'https://www.instagram.com/crochet_farm_/reel/Db0bPl7xBIJ/'],
            ['Cute Bouquet Keychain', 120, 'images/Screenshot 2026-11-28 150227.png'],
            ['Duddu and Bubbu Keychain', 300, 'images/Screenshot 2026-11-28 150343.png'],
            ['Honey Bee Keychain', 120, 'images/Screenshot 2026-11-28 150315.png'],
            ['Hello Kitty Face Keychain', 80, 'images/658068213_17917612344335634_2835322029685943322_n.jpg'],
            ['Football and Jersey Keychain', 120, 'images/730397796_17933557269335634_4199452334203098144_n.jpg']
        ]
    ],

    'Bag Charms': [
        '🎀',
        'images/902592124_1820983512562969_4829427819834051265_n.jpg',
        [  ['Orange Duck', 100, 'images/13_orange_duck.jpg'],
            ['Green Duck', 100, 'images/15_green_duck.jpg'],
            ['Tomato Bag Charm', 80, 'images/Screenshot 2026-11-28 153600.png', 'https://www.instagram.com/crochet_farm_/reel/DT0g6zREcIh/'],
            ['Chick AirPods Bag Charm', 80, 'images/902592124_1820983512562969_4829427819834051265_n.jpg', 'https://www.instagram.com/crochet_farm_/reel/DfuIBIjRNWr/'],
            ['Joker AirPods Bag Charm', 80, 'images/651002600_1662658271835525_1169047387349556951_n.jpg'],
            ['Sunflower Bag Charm', 80, 'images/652394074_17916151968335634_8452924080182559094_n.jpg'],
            ['Murli Bag Charm', 80, 'images/670186602_17921331414335634_3952820810938594513_n.jpg'],
            ['Daisy Bag Charm', 80, 'images/747526480_17936855727335634_5634333047625254949_n.jpg'],
            ['Lotus Bag Charm', 80, 'images/828562144_17949159057335634_6552874681434149940_n.jpg', 'https://www.instagram.com/crochet_farm_/reel/Ddx5pxbxPkf/'],
            ['Long-Neck Sid Bag Charm', 120, 'images/Screenshot 2026-11-26 142403.png', 'https://www.instagram.com/crochet_farm_/reel/DdduUh-xb6L/'],
            ['Key Holder Bag Charm', 80, 'images/Screenshot 2026-11-28 153621.png', 'https://www.instagram.com/crochet_farm_/reel/DT-nGLXkQXe/'],
            ['Strawberry Bag Charm', 80, 'images/Screenshot 2026-11-28 153646.png'],
            ['Lipstick Holder Bag Charm', 80, 'images/Screenshot 2026-11-28 153715.png', 'https://www.instagram.com/crochet_farm_/reel/DVU2oVVkV7A/']
        ]
    ],

    'Flower Pots': [
        '🪴',
        'images/718264995_17930234961335634_8588735163897730994_n.jpg',
        [
 ['Red Rose Pot', 200, 'images/20_red_rose_pot.jpg'],
             ['Daisy Mini Pot', 200, 'images/Screenshot 2026-11-28 152142.png'],
            ['Sunflower Pot', 200, 'images/Screenshot 2026-11-27 214722.png', 'https://www.instagram.com/crochet_farm_/reel/DWITMJfkaWn/'],
            ['Tulip Pot', 200, 'images/718264995_17930234961335634_8588735163897730994_n.jpg'],
           
            
        ]
    ],

    'Table Mats': [
        '🍽️',
        'images/705682116_17927719569335634_6768800979288048214_n.jpg',
        [
            ['Red Tulip Table Mat (Small Size)', 250, 'images/661823279_1476598720662170_4484278907634679999_n.jpg', 'https://www.instagram.com/crochet_farm_/reel/DWq7gzDEeTE/'],
            ['Blue Rose Table Mat (Medium Size)', 500, 'images/705682116_17927719569335634_6768800979288048214_n.jpg', 'https://www.instagram.com/crochet_farm_/p/DYriQlfGHuW/'],
            ['Pink Rose Table Mat (Medium Size)', 500, 'images/615705318_17907418959335634_5219020242922888873_n.jpg', 'https://www.instagram.com/crochet_farm_/p/DTf5M9VjcRo/']
        ]
    ],

    'Flower Bouquets': [
        '💐',
        'images/747762317_17937127701335634_7273135121593293485_n.jpg',
        [
                ['2 Sunflower Bouquet', 500, 'images/11_sunflower_bouquet.jpg'],
                    ['lily bouquet', 700, 'images/10_lily_bouquet.jpg'],                    
            ['Forever Pink and White Rose Bouquet', 880, 'images/Screenshot 2026-11-26 142649.png'],
            ['Forever Red Rose Bouquet', 880, 'images/Screenshot 2026-11-28 160109.png'],
            ['Sunflower Bunch', 550, 'images/782209364_17943565884335634_1003406219494579987_n.jpg'],
            ['Yellow Tulip Bouquet', 375, 'images/747762317_17937127701335634_7273135121593293485_n.jpg'],
            ['Pastel Tulip Bouquet', 500, 'images/795946638_17945778666335634_4667440184261913021_n.jpg'],
            ['Red Rose Bouquet (2 Roses)', 320, 'images/797024105_17945789199335634_772247727433417693_n.jpg'],
            ['Blue Rose Bouquet (2 Roses)', 320, 'images/Screenshot 2026-11-28 161030.png'],
            ['Single Red Rose with Card', 120, 'images/727621306_17932499121335634_1839633443312522641_n.jpg'],
            ['Single Tulip Bouquet', 120, 'images/770738413_17941501167335634_1899088510393956171_n.jpg'],
            ['Single Lily Bouquet', 120, 'images/727519147_17932000032335634_9012549505114837430_n.jpg'],
            ['Mixed Flower Bouquet', 540, 'images/752538859_17938446084335634_2315313719519324756_n.jpg'],
            ['Blue Theme Bouquet', 600, 'images/865713963_17953640844335634_8870246511366814736_n.jpg', 'https://www.instagram.com/crochet_farm_/reel/De3H2rkxO3S/']
        ]
    ],

    'Pouches': [
        '👝',
        'images/Screenshot 2026-11-26 222549.png',
        [
             ['Blue Pouch with dog', 120, 'images/12_blue_pouch.jpg'],
              ['Green Money Pouch', 120, 'images/18_green_card_holder.jpg'],
                  ['Flower top Pouch', 150, 'images/17_flower_top_pouch.jpg'],             
            ['Blue or Yellow Pouch', 120, 'images/Screenshot 2026-11-28 162457.png', 'https://www.instagram.com/crochet_farm_/reel/Dfhvd78xkGo/'],
            ['Cute Blue Pouch', 100, 'images/Screenshot 2026-11-26 222528.png'],
            ['Cute Bear Pouch', 100, 'images/Screenshot 2026-11-26 222549.png', 'https://www.instagram.com/crochet_farm_/reel/DWv9JN7kUS9/'],
            ['Round Daisy Pouch', 80, 'images/Screenshot 2026-11-26 222617.png', 'https://www.instagram.com/crochet_farm_/reel/DVkrBPnEcqA/'],
            ['Cute Cat Pouch', 80, 'images/Screenshot 2026-11-28 153926.png'],
            ['White and Pink Pouch', 120, 'images/Screenshot 2026-11-26 222638.png', 'https://www.instagram.com/crochet_farm_/reel/DV_ZWzbEZAB/'],
            ['Sunflower Pouch', 80, 'images/660816897_17920325934335634_2270423152731395126_n.jpg']
        ]
    ],

    'Hair Accessories': [
        '🎀',
        'images/628177847_17910597891335634_4344710904238553462_n.jpg',
        [
                  ['Red Hair Bow', 80, 'images/compressed_WhatsApp Image 2026-12-05 at 2.59.47 PM.jpeg'],
                        ['Red HairBand', 80, 'images/compressed_Gemini_Generated_Image_eevf1peevf1peevf.png'],
            ['Gajra (Small Size)', 150, 'images/Screenshot 2026-11-26 142201.png', 'https://www.instagram.com/crochet_farm_/reel/DcaB1s3srKR/'],
            ['Hair Bow (Small Size)', 80, 'images/628177847_17910597891335634_4344710904238553462_n.jpg'],
            ['Sunflower Hair Tie', 80, 'images/640155182_17912344062335634_1191871158588474725_n.jpg'],
            ['Long Crochet Mullapoo', 200, 'images/Screenshot 2026-11-26 142219.png'],
            ['Tulip Hair Tie', 80, 'images/660139834_17919657135335634_2734662508875450209_n.jpg', 'https://www.instagram.com/crochet_farm_/reel/DWkqTHIkXjJ/'],
            ['Crochet Scrunchies', 80, 'images/731397559_17934421095335634_230928471924718091_n.jpg'],
            ['Mullapoo Scrunchie', 120, 'images/Screenshot 2026-11-26 142124.png', 'https://www.instagram.com/crochet_farm_/reel/Denw1P9RjeC/'],
            ['Tulip Hairband', 80, 'images/656283324_17917332645335634_3946970066631418213_n.jpg', 'https://www.instagram.com/crochet_farm_/reel/DUvHLS4kQEl/'],
            ['Pink Hairband', 80, 'images/650968244_17915786217335634_4415864774556893384_n.jpg'],
            ['Long Bow (Multicolour)', 100, 'images/689051138_17924673426335634_4145429001541053440_n.jpg'],
            ['Bandana (Multicolour)', 120, 'images/763992648_17940426534335634_4683131967453086135_n.jpg', 'https://www.instagram.com/crochet_farm_/reel/DWtXX2rkSmM/'],
            ['Vadamalli Hair Tie', 120, 'images/731644499_17936147244335634_2108648077543540902_n.jpg'],
            ['Pandala Tie', 250, 'images/618910838_17907722085335634_337100662404351984_n.jpg', 'https://www.instagram.com/crochet_farm_/p/DTmnZtYjZHB/'],
            ['Flower Crown Tie', 120, 'images/657864136_17918855949335634_6090450994541318623_n.jpg'],
            ['Crochet Cat Hair Clip', 50, 'images/670861740_1754277692222483_8570131015226791848_n.jpg', 'https://www.instagram.com/crochet_farm_/reel/DXBr2pckRlH/'],
            ['Crochet Hair Clip', 60, 'images/726763669_986762327319702_7880933826187782136_n.jpg', 'https://www.instagram.com/crochet_farm_/reel/DZzp3esxsN-/']
        ]
    ],

    'Dress ': [
        '👗',
        'images/Screenshot 2026-11-26 142036.png',
        [
            ['Black Rose Bouquet Dress', 2800, 'images/Screenshot 2026-11-26 141953.png'],
            ['Pink Rose Bouquet Dress', 2800, 'images/Screenshot 2026-11-26 142053.png'],
            ['Red Rose Bouquet Dress', 2800, 'images/Screenshot 2026-11-26 142036.png', 'https://www.instagram.com/crochet_farm_/reel/DbfzEfbxeMR/'],
            ['Cream Rose Bouquet Dress', 2800, 'images/Screenshot 2026-11-26 142016.png']
        ]
    ],

    'Hampers ': [
        '🎁',
        'images/658864609_17924825856335634_4554380406635079305_n.jpg',
        [
             ['Cute Christmas Crochet Gift Hamper', 299, 'images/compressed_Gemini_Generated_Image_b57n1rb57n1rb57n.png'],
            ['Crochet Hamper (7 Items)', 500, 'images/684265685_17924744169335634_470981447490543307_n.jpg'],
            ['Gift Hamper (Sunflower Pot, Pouch, Bow and Minion)', 475, 'images/658864609_17924825856335634_4554380406635079305_n.jpg'],
            ['Yellow Crochet Gift Hamper', 475, 'images/730437059_17933768592335634_1930417700318594683_n.jpg'],
            ['Blue Crochet Gift Hamper', 475, 'images/Screenshot 2026-11-28 181351.png'],
            ['Pink Crochet Gift Hamper', 475, 'images/Screenshot 2026-11-28 181703.png'],
            ['Red Crochet Gift Hamper', 475, 'images/Screenshot 2026-11-28 181857.png'],
            ['Purple Crochet Gift Hamper', 475, 'images/WhatsApp Image 2026-11-28 at 6.26.20 PM.jpeg']
        ]
    ],

    'other ': [
        '',
        'images/Screenshot 2026-11-28 185018.png',
        [
           ['Crochet Pencil Topper (per piece)', 45, 'images/Screenshot 2026-11-26 142242.png', 'https://www.instagram.com/crochet_farm_/reel/DeDwQUtRe3V/'],
['Crochet Flowers (per flower)', 120, 'images/Screenshot 2026-11-28 185018.png', 'https://www.instagram.com/crochet_farm_/p/Df_XzXbR1wz/'],
            ['Crochet Pen Stand ', 150, 'images/Screenshot 2026-11-28 190242.png', 'https://www.instagram.com/crochet_farm_/reel/DZSbfVrxU_M/'],
            ['Crochet Photo Frame', 120, 'images/Screenshot 2026-11-28 190146.png', 'https://www.instagram.com/crochet_farm_/reel/DXQpfk3EcrP/'],
            ['Crochet Varamala (Large Size)', 175, 'images/Screenshot 2026-11-28 184853.png', 'https://www.instagram.com/crochet_farm_/reel/DYbGlgNRS8P/'],
            ['Spider-Man Hat', 400, 'images/Screenshot 2026-11-28 184809.png', 'https://www.instagram.com/crochet_farm_/reel/DctY-RfRv5f/'],
            ['Fish Squishy', 100, 'images/Screenshot 2026-11-28 185159.png', 'https://www.instagram.com/crochet_farm_/reel/DgOnEW_hmeI/'],
            ['Large Sunflower Curtain Tie', 320, 'images/680927628_17923290789335634_2730046900900145016_n.jpg', 'https://www.instagram.com/crochet_farm_/reel/DXmDce2EUSR/']
        ]
    ],
};

const P=[];let n=0;
for(const c in C)C[c][2].forEach(p=>P.push({id:++n,cat:c,name:p[0],price:p[1],img:U(p[2]),ig:(p[3]||'').trim()}));
const FL=[['Rose',80,'🌹'],['Sunflower',80,'🌻'],['Tulip',80,'🌷'],['Daisy',80,'🌼'],['Lavender',80,'🪻'],['Lily',80,'🌺']];   // old drawn flowers (kept for compatibility)
const WRAP=20;                                     // wrapping paper = ₹20
let cart=[],bq=[],cur='all',curCat=null;
try{cart=JSON.parse(localStorage.getItem('cf_cart')||'[]')}catch(e){}
const $=id=>document.getElementById(id);
const save=()=>{try{localStorage.setItem('cf_cart',JSON.stringify(cart))}catch(e){}$('cc').textContent=cart.reduce((a,i)=>a+i.qty,0)};
const FB="data:image/svg+xml;utf8,"+encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' width='400' height='300'><rect width='400' height='300' fill='#fff0b8'/><text x='200' y='175' font-size='90' text-anchor='middle'>🧶</text></svg>");
const im=(s,a)=>`<img src="${s}" alt="${a}" loading="lazy" onerror="this.onerror=null;this.src='${FB}'">`;
function toast(m){const t=$('toast');t.textContent=m;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),1800)}
function show(v){['home','list','bouquet','cart'].forEach(x=>$('v-'+x).classList.toggle('hide',x!==v));scrollTo({top:0,behavior:'smooth'})}
function go(v){if(v==='home'){$('q').value='';show('home')}else if(v==='bouquet'){show('bouquet');drawBq()}else if(v==='cart'){show('cart');drawCart()}}

function openIG(id){const p=P.find(x=>x.id===id);if(!p||!p.ig)return;window.open(p.ig,'_blank','noopener')}
function showCat(c){curCat=c;cur=c;renderList()}
function renderList(items,title){
 const list=items||P.filter(p=>p.cat===cur);
 $('lt').textContent=title||(C[cur]?C[cur][0]+' '+cur:'');
 $('chips').innerHTML=items?'':['Home',...Object.keys(C)].map(k=>k==='Home'?`<button class="chip" onclick="go('home')">← All</button>`:`<button class="chip ${k===cur?'on':''}" onclick="showCat('${k}')">${k}</button>`).join('');
 $('listGrid').innerHTML=list.length?list.map(card).join(''):'<div class="empty">No products found 🌸</div>';show('list')}
const WC=[['White','#ffffff'],['Black','#2b2b2b']];   // wrapping paper colours

/* Start positions (x,y as fractions of the bouquet stage) */
const POS =[[.5,.3],[.36,.34],[.64,.34],[.27,.4],[.5,.43],[.73,.4],[.42,.23],[.6,.23],[.33,.27],[.68,.27]];
const POSL=[[.5,.25],[.38,.28],[.62,.28],[.29,.31],[.71,.31],[.5,.33],[.43,.21],[.57,.21],[.34,.24],[.66,.24]];

const LIM=f=>f.l?{x:[.2,.8],y:[.17,.36]}:{x:[.18,.82],y:[.12,.42]};
function clampPos(f){const L=LIM(f);f.x=Math.min(L.x[1],Math.max(L.x[0],f.x));f.y=Math.min(L.y[1],Math.max(L.y[0],f.y))}
const tf=f=>`rotate(${f.r||0}deg) scale(${f.s||1})`;

const BQIMG="data:image/svg+xml;utf8,"+encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><rect width='200' height='200' fill='#fff0b8'/><text x='100' y='130' font-size='100' text-anchor='middle'>💐</text></svg>");
let wi=0,sel=-1,zc=1,dr=null;
const pet=(n,rx,ry,c,r,st)=>Array.from({length:n},(_,i)=>`<ellipse cx="50" cy="${50-r}" rx="${rx}" ry="${ry}" fill="${c}" ${st?`stroke="${st}" stroke-width="1"`:''} transform="rotate(${i*360/n} 50 50)"/>`).join('');
function fsvg(t){let b='';
 if(t==0)b=pet(8,16,19,'#e0506f',20)+pet(6,12,14,'#f27c97',12)+pet(4,8,9,'#c93d5f',6)+'<circle cx="50" cy="50" r="5" fill="#a82c4a"/>';
 if(t==1)b=pet(14,6,16,'#f6c445',29)+pet(14,5,13,'#f9d56e',25)+'<circle cx="50" cy="50" r="18" fill="#6b4423"/><circle cx="50" cy="50" r="10" fill="#4a2f17"/>';
 if(t==2)b='<path d="M28 38Q28 80 50 84Q72 80 72 38L61 52 50 26 39 52Z" fill="#f68fb0"/><path d="M39 52L50 26 61 52Q50 84 39 52Z" fill="#ec6c98"/>';
 if(t==3)b=pet(12,5.5,16,'#fff',29,'#e6e0d6')+'<circle cx="50" cy="50" r="10" fill="#f6c445"/>';
 if(t==4)b=[0,1,2,3,4,5,6].map(i=>`<circle cx="${50-(6-i)*1.2}" cy="${88-i*11}" r="${7-i*.4}" fill="#9b7ed1"/><circle cx="${50+(6-i)*1.2+4}" cy="${84-i*11}" r="${6.5-i*.4}" fill="#b49be0"/>`).join('')+'<circle cx="50" cy="10" r="5" fill="#9b7ed1"/>';
 if(t==5)b=pet(6,10,25,'#ff9ec7',24,'#e86aa3')+pet(6,3,15,'#d6457f',20)+'<circle cx="50" cy="50" r="5" fill="#f6c445"/>';
 return `<svg viewBox="0 0 100 100">${b}</svg>`}

/* ===== Name Bouquet: one flower per letter A–Z ===== */
const AL={A:['Fern','leaf','#5aa84f'],B:['Bluebell','tul','#6fa8ea'],C:['Peony','pet','#f4a3c0','#d6457f',12],D:['Daisy','pet','#ffffff','#f6c445',10],E:['Eucalyptus','leaf','#7fb69a'],F:['Mimosa','dots','#f6c445'],G:['Blue Daisy','pet','#8ec9f0','#f6c445',10],H:['Heart Bloom','heart','#e0364f'],I:['Lavender','dots','#9b7ed1'],J:['Bee','bee'],K:['Daffodil','pet','#fde76a','#f29b2b',6],L:['Yellow Tulip','tul','#f6c445'],M:['Poppy','pet','#e53935','#3b2a20',5],N:['Violet','pet','#9b7ed1','#f6c445',5],O:['Rose','pet','#d92b4b','#a82c4a',9],P:['Pink Tulip','tul','#f68fb0'],Q:['Berry Sprig','dots','#d6454f'],R:['Anthurium','heart','#d6203a'],S:['Sunflower','pet','#f6c445','#6b4423',14],T:['Ladybug','bug'],U:['Cosmos','pet','#f27cb0','#f6c445',8],V:['Small Tulip','tul','#ec6c98'],W:['Hydrangea','dots','#b49be0'],X:['Gypsophila','dots','#ffffff'],Y:['Orange Bloom','pet','#f9a95a','#f6c445',7],Z:['White Bloom','pet','#ffffff','#f6c445',6]};
const NP=80;let mode=0,nm='';   // every flower (name-bouquet letter or picked flower) = ₹80

/* ===== Pick Flowers: your pictures from images/files/flowers_transparent ===== */
const PK_DIR='images/files/flowers_transparent/';
const PK_EXT='.png';                               // change to '.webp' if your files are webp
const PK_RAW='gypsophila,lavender,carnation,gerbera,chamomile,ranunculus,blue-oxypetalum,pink-rose-bunch,blue-delphinium,purple-anemone,daffodil,pink-rose,red-anthurium,bellflower,freesia,tulip,three-roses,daisy,red-trumpet-flowers,violet,lilac-aster,white-daffodil,orange-gladiolus,purple-daisy,orange-berry-branch,blue-forgetmenot,yellow-marigold,yellow-cream-rose,red-roses-two,cream-tulips-two,pink-peony,coral-lily,blue-roses-bunch,yellow-mimosa-two,purple-crocus,pink-daisy-pair,purple-lavender-pair,purple-hydrangea,orange-tulip,green-leaf-branches-two,sunflower,pink-lily,white-lily,lily-of-valley-two,cream-cosmos,blue-white-forgetmenot';
const PK=PK_RAW.split(',').map((s,i)=>{const k=String(i+1).padStart(2,'0');
  return ['P'+k, s.replace(/-/g,' ').replace(/\b\w/g,c=>c.toUpperCase()), PK_DIR+k+'_'+s+PK_EXT]});
/* ===== Extra items (characters on sticks) – files sit in the same folder, no number prefix ===== */
const PK_EXTRA=[
 ['Panda','panda_on_stick_transparent'],
 ['Bunny Heart','bunny_heart_on_stick_transparent'],
 ['Graduation Bear','bear_graduation_on_stick_transparent'],
 ['Bee','bee_on_stick_transparent'],
 ['Heart Wings Wand','heart_wings_wand_transparent'],
 ['Chick','chick_on_stick_transparent'],
 ['Chick Bow','chick_bow_on_stick_transparent'],
 ['Chick Frog Hat','chick_frog_hat_on_stick_transparent'],
 ['Penguin Blue','penguin_blue_on_stick_transparent'],
 ['Penguin Pink','penguin_pink_on_stick_transparent']
];
PK_EXTRA.forEach((e,i)=>PK.push(['P'+String(PK.length+1).padStart(2,'0'),e[0],PK_DIR+e[1]+PK_EXT]));
PK.forEach(p=>{AL[p[0]]=[p[1],'leaf','#5aa84f'];PKSRC[p[0]]=p[2]});   // register so drag / rotate / size / snapshot all work

function lsvgDrawn(L){const a=AL[L],k=a[1];let b='';
 if(k=='pet'){const n=a[4],rx=Math.min(17,Math.max(7,160/n));b=Array.from({length:n},(_,i)=>`<ellipse cx="50" cy="28" rx="${rx}" ry="22" fill="${a[2]}" stroke="#0002" stroke-width="1" transform="rotate(${i*360/n} 50 50)"/>`).join('')+`<circle cx="50" cy="50" r="10" fill="${a[3]}"/>`}
 if(k=='tul')b=`<path d="M28 38Q28 80 50 84Q72 80 72 38L61 52 50 26 39 52Z" fill="${a[2]}"/><path d="M39 52L50 26 61 52Q50 84 39 52Z" fill="#000" opacity=".12"/>`;
 if(k=='leaf')b=[-40,0,40].map(r=>`<ellipse cx="50" cy="30" rx="10" ry="24" fill="${a[2]}" transform="rotate(${r} 50 75)"/>`).join('');
 if(k=='heart')b=`<path d="M50 88C8 58 12 14 50 36C88 14 92 58 50 88Z" fill="${a[2]}"/>`;
 if(k=='dots')b=Array.from({length:12},(_,i)=>`<circle cx="${50+(i%2?9:-9)+(i%3-1)*3}" cy="${88-i*7}" r="${7-i*.25}" fill="${a[2]}" stroke="#0002"/>`).join('');
 if(k=='bee')b='<ellipse cx="50" cy="55" rx="30" ry="22" fill="#f6c445"/><path d="M42 36v38M56 36v38" stroke="#222" stroke-width="8"/><ellipse cx="40" cy="30" rx="12" ry="9" fill="#e8f4ff" stroke="#9cc"/><ellipse cx="60" cy="30" rx="12" ry="9" fill="#e8f4ff" stroke="#9cc"/>';
 if(k=='bug')b='<circle cx="50" cy="55" r="32" fill="#e0302f"/><path d="M50 23v64" stroke="#222" stroke-width="3"/><circle cx="50" cy="26" r="12" fill="#222"/><circle cx="36" cy="50" r="5" fill="#222"/><circle cx="64" cy="50" r="5" fill="#222"/><circle cx="38" cy="70" r="5" fill="#222"/><circle cx="62" cy="70" r="5" fill="#222"/>';
 return `<svg viewBox="0 0 100 100">${b}</svg>`}

const lsvg=L=>`<img class="fimg" src="${flowerSrc(L)}" alt="${AL[L][0]}" draggable="false" onerror="this.onerror=null;this.outerHTML=lsvgDrawn('${L}')">`;

const pr=f=>f.l?NP:FL[f.t][1], nmf=f=>f.l?AL[f.l][0]:FL[f.t][0];
function setMode(m){
 if(m!==mode){                                   // switching Pick Flowers <-> Name Bouquet: start a fresh bouquet
  if(bq.length){bq=[];sel=-1;toast('Bouquet cleared 🌸')}
  nm='';
 }
 mode=m;$('m0').classList.toggle('on',!m);$('m1').classList.toggle('on',!!m);drawPal();drawBq()}

function put(o){
 const k=bq.length,p=(o.l?POSL:POS)[k%10],q=(k/10|0);
 const f={...o,x:p[0]+q*.03,y:p[1]+q*.02,s:1,z:++zc};
 f.r=Math.round((f.x-.5)*(o.l?70:40));
 clampPos(f);bq.push(f);sel=bq.length-1;drawBq()}
function addFl(t){put({t})}
function addLt(l){put({l});toast(AL[l][0]+' added 🌸')}
function addAll(){[...nm.toUpperCase()].forEach(l=>put({l}))}

function applyTf(){const f=bq[sel];if(!f)return;const el=document.querySelector(`.fw[data-i="${sel}"] .fi`);if(el)el.style.transform=tf(f);stems()}
function setR(v){if(bq[sel]){bq[sel].r=+v;applyTf()}}
function setS(v){if(bq[sel]){bq[sel].s=+v/100;applyTf()}}
function rot(d){const f=bq[sel];if(!f)return;f.r=(((f.r||0)+d+540)%360)-180;drawBq()}

function stems(){$('stems').innerHTML=bq.map(f=>{
 let x=f.x*340,y=f.y*420;
 if(f.l){const a=(f.r||0)*Math.PI/180,h=34*(f.s||1);x-=Math.sin(a)*h;y+=Math.cos(a)*h}
 return `<line x1="${x}" y1="${y}" x2="170" y2="235" stroke="#3f8f3a" stroke-width="${f.l?3:5}" stroke-linecap="round"/>`}).join('')}

function drawBq(){
 $('stage').style.setProperty('--wc',WC[wi][1]);
 $('wsw').innerHTML=WC.map((w,i)=>`<button class="sw ${i===wi?'on':''}" style="background:${w[1]}" title="${w[0]}" onclick="wi=${i};drawBq()"></button>`).join('');
 $('flw').innerHTML=bq.map((f,i)=>`<div class="fw ${f.l?'lt':''} ${i===sel?'sel':''}" data-i="${i}" style="left:${f.x*100}%;top:${f.y*100}%;z-index:${f.z}"><div class="fi" style="transform:${tf(f)}">${f.l?lsvg(f.l):fsvg(f.t)}</div>${i===sel?`<span class="x" onpointerdown="event.stopPropagation()" onclick="event.stopPropagation();bq.splice(${i},1);sel=-1;drawBq()">✕</span>`:''}</div>`).join('');
 stems();
 const N=bq.length,fp=bq.reduce((a,f)=>a+pr(f),0),cnt={};bq.forEach(f=>cnt[nmf(f)]=(cnt[nmf(f)]||0)+1);
 const s=bq[sel];
 const tune=s?`<div class="tune"><button class="chip" onclick="rot(-15)" title="Rotate left">↺</button>
  <label>Rotate <input type="range" min="-180" max="180" step="1" value="${s.r||0}" oninput="setR(this.value)"></label>
  <button class="chip" onclick="rot(15)" title="Rotate right">↻</button>
  <label>Size <input type="range" min="50" max="170" step="1" value="${Math.round((s.s||1)*100)}" oninput="setS(this.value)"></label></div>`:'';
 $('bsum').innerHTML=tune+`<div>${Object.entries(cnt).map(([k,v])=>k+' × '+v).join(' · ')||'No flowers yet — tap a flower to start 🌸'}</div>
 <div>Flowers: <b>${N}</b> · ₹${fp}</div><div>Wrapping (${WC[wi][0]}): ₹${WRAP}</div><div class="tot">Total: ₹${N?fp+WRAP:0}</div>`}

$('flw').addEventListener('pointerdown',e=>{const el=e.target.closest('.fw');if(!el||e.target.classList.contains('x'))return;e.preventDefault();const i=+el.dataset.i;bq[i].z=++zc;sel=i;drawBq();dr=i});
addEventListener('pointermove',e=>{if(dr===null||!bq[dr])return;const r=$('stage').getBoundingClientRect(),f=bq[dr];
 f.x=(e.clientX-r.left)/r.width;f.y=(e.clientY-r.top)/r.height;clampPos(f);
 const el=document.querySelector(`.fw[data-i="${dr}"]`);if(el){el.style.left=f.x*100+'%';el.style.top=f.y*100+'%'}stems()});
addEventListener('pointerup',()=>dr=null);
function qty(k,d){cart[k].qty+=d;if(cart[k].qty<1)cart.splice(k,1);save();drawCart()}

$('catGrid').innerHTML=Object.keys(C).map(c=>`<div class="cat" onclick="showCat('${c}')">${im(U(C[c][1]),c)}<b>${C[c][0]} ${c}</b></div>`).join('');
$('arch').innerHTML=im(U('images/Screenshot 2026-11-28 163108.png').replace('w=600','w=900'),'Handmade crochet');
if(LOGO){document.querySelectorAll('.lg').forEach(e=>e.outerHTML=`<img class="lg" src="${LOGO}" alt="Crochet Farm logo">`);$('fav').href=LOGO}
save();

/* CROCHET FARM – extras (merged)
   Adds: item codes, code search, "Share Your Idea" form, bouquet codes + image, WhatsApp photo sharing */

/* ===== 1. ITEM CODES (category prefix + number inside the category) =====
   NOTE: add NEW products at the END of a category so old codes never change. */
const PFX={'Bags':'BG','Dolls':'DL','Keychains':'KC','Bag Charms':'BC','Flower Pots':'FP','Table Mats':'TM','Flower Bouquets':'FB','Pouches':'PO','Hair Accessories':'HA','Dress':'DR','Hampers':'HM','other':'OT'};
(()=>{const c={};P.forEach(p=>{const k=p.cat.trim();c[k]=(c[k]||0)+1;p.code=(PFX[k]||'XX')+String(c[k]).padStart(3,'0')})})();
/* ===== DELIVERY CHARGE (based on cart subtotal) =====
   under ₹500 = ₹80 · ₹500 to ₹999 = ₹110 · any custom bouquet = ₹110 · ₹1000 and above = FREE */
const hasBq=()=>cart.some(i=>String(i.key).startsWith('b'));   // custom bouquet in cart
const delivery=s=>s>=1000?0:(hasBq()||s>=500)?110:80;
const subTotal=()=>cart.reduce((a,i)=>a+i.price*i.qty,0);
const dtxt=()=>{const d=delivery(subTotal());return d?'Delivery ₹'+d:'Free delivery 🎉'};
const itemCode=i=>i.codes||i.code||((P.find(x=>'p'+x.id===i.key)||{}).code)||'';
const fcode=f=>f.l?(PKSRC[f.l]?f.l:'LT-'+f.l):'FL0'+(f.t+1);   // P01..P46 for picked flowers, LT-A.. for name letters

/* ===== 2. WhatsApp sender: photos via share sheet (mobile), else plain text to the shop number ===== */
async function sendWA(text,files,num){
 files=(files||[]).filter(Boolean);
 try{navigator.clipboard&&navigator.clipboard.writeText(text).catch(()=>{})}catch(e){}
 if(files.length&&navigator.canShare&&navigator.canShare({files})){
  try{await navigator.share({files,text});toast('Choose WhatsApp → CROCHET FARM 💬');return}
  catch(e){if(e&&e.name==='AbortError')return}
 }
 if(files.length)toast('Photos can’t attach here – please add them in the chat 📷');
 const url=`https://wa.me/${num||WA}?text=${encodeURIComponent(text)}`;
 const w=window.open(url,'_blank');
 if(!w)location.href=url;                          // popup blocked → open in same tab
}
const urlFile=async(u,name)=>{try{const b=await (await fetch(u)).blob();const ext=(b.type.split('/')[1]||'jpg').replace('jpeg','jpg');return new File([b],name+'.'+ext,{type:b.type||'image/jpeg'})}catch(e){return null}};

/* ===== 3. Cards, search, enquiry (now with item code) ===== */
function card(p){const ig=!!p.ig;
 return `<div class="card"><div class="im ${ig?'':'nolink'}" ${ig?`onclick="openIG(${p.id})"`:''}>${im(p.img,p.name)}${ig?'<span class="tag">📸 View on Instagram</span>':''}</div>
<div class="in"><h3 onclick="wa(${p.id})">${p.name}</h3><div class="pc">Code: <b>${p.code}</b></div><div class="price">₹${p.price}</div>
<button class="btn" onclick="addCart(${p.id})">Add to Cart</button></div></div>`}
function doSearch(v){v=v.trim().toLowerCase();if(!v){if(!$('v-list').classList.contains('hide'))go('home');return}
 const cv=v.replace(/[\s-]/g,'');
 renderList(P.filter(p=>(p.name+' '+p.cat).toLowerCase().includes(v)||p.code.toLowerCase().includes(cv)),`Results for "${v}"`)}
function wa(id){const p=P.find(x=>x.id===id);
 const m=`Hi CROCHET FARM! 🧶\nI am interested in this product\n\n🔖 Item Code: ${p.code}\n🛍️ Product: ${p.name}\n📷 Photo: ${absImg(p.img)}`+(SHOW_PRICE_IN_ORDER?`\n💰 Price: ₹${p.price}`:'');
 window.open(`https://wa.me/${WA}?text=${encodeURIComponent(m)}`,'_blank')}
function addCart(id){const p=P.find(x=>x.id===id);const e=cart.find(i=>i.key==='p'+id);
 e?e.qty++:cart.push({key:'p'+id,code:p.code,name:p.name,price:p.price,img:p.img,qty:1});save();toast('Added to cart 🛒 · '+dtxt())}

/* ===== 4. Cart + order (codes + images) ===== */
function drawCart(){const b=$('cartBody');
 if(!cart.length){b.innerHTML='<div class="empty">Your cart is empty 🧶<br><br><button class="btn" onclick="go(\'home\')">Start Shopping</button></div>';return}
 const t=cart.reduce((a,i)=>a+i.price*i.qty,0);
 b.innerHTML=cart.map((i,k)=>{const c=itemCode(i);return `<div class="ci">${im(i.img,i.name)}<div class="d"><b>${i.name}</b>${c?`<div class="pc">🔖 ${c}</div>`:''}<div class="price">₹${i.price}</div></div>
 <div class="q"><button onclick="qty(${k},-1)">−</button><span>${i.qty}</span><button onclick="qty(${k},1)">+</button></div>
 <button class="rm" onclick="cart.splice(${k},1);save();drawCart()">🗑️</button></div>`}).join('')+
 `<div class="bill"><div><span>Items</span><span>₹${t}</span></div><div><span>🚚 Delivery</span><span class="${delivery(t)?'':'free'}">${delivery(t)?'₹'+delivery(t):'FREE 🎉'}</span></div>${t<1000?`<p class="dnote">Add ₹${1000-t} more for FREE delivery 🎉</p>`:''}<div class="ctot">Total: ₹${t+delivery(t)}</div></div><div class="ordbtns"><button class="btn alt" onclick="checkout()">Order via WhatsApp 💬</button></div>`}
function orderText(links){
 const total=cart.reduce((a,i)=>a+i.price*i.qty,0);
 return `Hi CROCHET FARM! 🧶💗\n\nI'd like to place an order!\n\n🛍️ ORDER DETAILS:\n\n`+
 cart.map((i,k)=>{const c=itemCode(i),l=links?absImg(i.img):'';
  return `${k+1}. ${i.name} × ${i.qty}`+(SHOW_PRICE_IN_ORDER?` – ₹${i.price*i.qty}`:'')+(c?`\n🔖 Item Code: ${c}`:'')+(l?`\n📷 Image: ${l}`:'')}).join('\n\n')+
 `\n\n🚚 Delivery: ${delivery(total)?'₹'+delivery(total):'FREE'}`+(SHOW_PRICE_IN_ORDER?`\n💰 Total: ₹${total+delivery(total)}`:'')+`\n\nPlease confirm my order.\nThank you! 🌸`}
function checkout(){if(!cart.length)return toast('Your cart is empty 🧶');
 window.open(`https://wa.me/${WA}?text=${encodeURIComponent(orderText(true))}`,'_blank')}
async function checkoutPhotos(){if(!cart.length)return toast('Your cart is empty 🧶');
 toast('Preparing photos… 📷');
 const files=await Promise.all(cart.slice(0,10).map((i,k)=>urlFile(i.img,(itemCode(i)||'item'+k).replace(/[^\w-]/g,'_'))));
 sendWA(orderText(false),files)}

/* ===== 5. Bouquet: palette codes, summary codes, image snapshot, share ===== */
function drawLet(){const L=[...nm.toUpperCase()];
 $('lets').innerHTML=(L.length?`<button class="btn" style="width:100%;margin-bottom:6px" onclick="addAll()">Add all ${L.length}</button>`:'<small>Type a name 🌸</small>')+
 L.map(c=>`<button class="f" style="width:100%;margin-bottom:6px" onclick="addLt('${c}')">${lsvg(c)}<div><b>${c} · ${AL[c][0]}</b><small>₹${NP} · LT-${c}</small></div></button>`).join('')}
function drawPal(){
 if(mode){$('fl').innerHTML=`<input class="nmi" placeholder="Type a name…" value="${nm}" oninput="nm=this.value.replace(/[^a-z]/gi,'');drawLet()"><div id="lets"></div>`;drawLet()}
 else $('fl').innerHTML=PK.map(p=>`<button class="f" onclick="addLt('${p[0]}')">${lsvg(p[0])}<div><b>${p[1]}</b><small>₹${NP} · ${p[0]}</small></div></button>`).join('')}
function bqLines(){const m={};bq.forEach(f=>{const k=fcode(f);m[k]=m[k]||{n:nmf(f),c:0};m[k].c++});return Object.entries(m).map(([k,v])=>`${v.n} [${k}] ×${v.c}`)}
const _drawBq=window.drawBq;
window.drawBq=function(){_drawBq();
 const box=[...$('bsum').children].find(e=>!e.classList.contains('tune'));
 if(box&&bq.length)box.innerHTML=bqLines().join('<br>')};

const loadImg=s=>new Promise((r,j)=>{const i=new Image();i.onload=()=>r(i);i.onerror=j;i.src=s});
const svgImg=s=>loadImg('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s.replace('<svg viewBox','<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox')));
async function bqSnap(){
 const W=340,H=420,S=2,c=document.createElement('canvas');c.width=W*S;c.height=H*S;
 const x=c.getContext('2d');x.scale(S,S);
 let g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#fff0b8');g.addColorStop(1,'#fffdf3');x.fillStyle=g;x.fillRect(0,0,W,H);
 const col=WC[wi][1];
 const back=new Path2D('M58 205L38 120Q66 98 92 132Q114 92 146 128Q170 88 194 128Q226 92 248 132Q274 98 302 120L282 205L204 406L136 406Z');
 x.fillStyle=col;x.fill(back);x.fillStyle='rgba(0,0,0,.25)';x.fill(back);
 x.strokeStyle='#3f8f3a';x.lineCap='round';
 bq.forEach(f=>{let px=f.x*W,py=f.y*H;
  if(f.l){const a=(f.r||0)*Math.PI/180,h=34*(f.s||1);px-=Math.sin(a)*h;py+=Math.cos(a)*h}
  x.lineWidth=f.l?3:5;x.beginPath();x.moveTo(px,py);x.lineTo(170,235);x.stroke()});
 const ord=[...bq].sort((a,b)=>a.z-b.z);
 const imgs=await Promise.all(ord.map(f=>f.l?loadImg(flowerSrc(f.l)).catch(()=>svgImg(lsvgDrawn(f.l))):svgImg(fsvg(f.t))));
 ord.forEach((f,i)=>{const im_=imgs[i];let h=f.l?H*.16:W*.15,w=f.l?h*(im_.naturalWidth/im_.naturalHeight||1):h;
  x.save();x.translate(f.x*W,f.y*H);x.rotate((f.r||0)*Math.PI/180);x.scale(f.s||1,f.s||1);
  x.shadowColor='rgba(0,0,0,.25)';x.shadowBlur=4;x.drawImage(im_,-w/2,-h/2,w,h);x.restore()});
 const fr=new Path2D('M42 178Q68 158 94 186Q120 160 150 190Q170 168 190 190Q220 160 246 186Q272 158 298 178L202 408Q170 414 138 408Z');
 x.fillStyle=col;x.fill(fr);
 g=x.createLinearGradient(42,0,298,0);[[0,.2,'0,0,0'],[.3,.3,'255,255,255'],[.55,.08,'0,0,0'],[.8,.25,'255,255,255'],[1,.22,'0,0,0']].forEach(s=>g.addColorStop(s[0],`rgba(${s[2]},${s[1]})`));
 x.fillStyle=g;x.fill(fr);
 x.fillStyle='#f6c445';x.strokeStyle='#c9961f';x.lineWidth=1.2;
 ['M168 306Q150 350 128 392L142 398Q166 352 176 308Z','M172 306Q190 350 212 392L198 398Q174 352 164 308Z','M87 282Q170 306 253 282L249 298Q170 322 91 298Z','M170 302Q126 268 112 296Q112 326 170 306Z','M170 302Q214 268 228 296Q228 326 170 306Z'].forEach(d=>{const p=new Path2D(d);x.fill(p);x.stroke(p)});
 x.beginPath();x.arc(170,303,8,0,7);x.fill();x.stroke();
 return c.toDataURL('image/jpeg',.85)}

function bqText(){const N=bq.length,fp=bq.reduce((a,f)=>a+pr(f),0);
 return `Hi CROCHET FARM! 🧶💐\nI created a custom bouquet:\n\n`+bqLines().map(l=>'🔖 '+l).join('\n')+`\n\n🎀 Wrapper: ${WC[wi][0]}\n🌸 Flowers: ${N}`+(SHOW_PRICE_IN_ORDER?`\n💰 Total: ₹${fp+WRAP}`:'')+`\n\nPlease confirm. Thank you! 🌸`}
async function addBouquet(){if(!bq.length)return toast('Choose at least 1 flower 🌸');
 const fp=bq.reduce((a,f)=>a+pr(f),0),N=bq.length,codes=bqLines().join(', ');
 const snap=await bqSnap().catch(()=>'');
 cart.push({key:'b'+Date.now(),name:`Custom Bouquet – ${WC[wi][0]} wrap (${N} flowers)`,codes,price:fp+WRAP,img:snap||BQIMG,qty:1});
 bq=[];sel=-1;save();drawBq();toast('Bouquet added 💐 · '+dtxt())}

/* ===== 6. "Share Your Idea" section (above categories) ===== */
$('cats').insertAdjacentHTML('beforebegin',`<section id="idea" class="idea"><h2>💡 Share Your Idea</h2>
<p class="hint">Have a design in mind? Tell us and we’ll crochet it for you!</p>
<div class="ideabox">
<label for="idT">Your idea</label>
<textarea id="idT" rows="5" placeholder="Eg: A pink flower handbag with my name on it…"></textarea>
<div class="two"><div><label for="idMin">Min budget (₹)</label><input id="idMin" type="number" inputmode="numeric" min="0" placeholder="300"></div>
<div><label for="idMax">Max budget (₹)</label><input id="idMax" type="number" inputmode="numeric" min="0" placeholder="800"></div></div>

<button class="btn alt" onclick="sendIdea()">Send Idea via WhatsApp 💬</button></div></section>`);

/* Sends idea + budget to WhatsApp (no file upload) */
function sendIdea(){
 const t=$('idT').value.trim(),a=$('idMin').value,b=$('idMax').value;
 if(!t)return toast('Please write your idea 💡');
 if(a&&b&&+b<+a)return toast('Max budget must be more than min');
 const bud=a&&b?`₹${a} – ₹${b}`:a?`Min ₹${a}`:b?`Max ₹${b}`:'Not specified';
 const msg=`Hi CROCHET FARM! 🧶💡\nI have a new idea for a custom crochet piece:\n\n📝 Idea:\n${t}\n\n💰 Budget: ${bud}\n\nPlease let me know if you can make it. Thank you! 🌸`;
 const url=`https://wa.me/${IDEA_WA}?text=${encodeURIComponent(msg)}`;
 const w=window.open(url,'_blank');
 if(!w)location.href=url;                          // popup blocked -> open in same tab
}

/* ===== 7. UI bits ===== */
$('q').placeholder='Search name or item code (BG001)…';
document.querySelector('nav .cartbtn').insertAdjacentHTML('beforebegin','<button class="nb" aria-label="Share idea" onclick="go(\'home\');setTimeout(()=>$(\'idea\').scrollIntoView({behavior:\'smooth\'}),60)">💡 Idea</button>');
$('featGrid').innerHTML=Object.keys(C).map(c=>card(P.find(p=>p.cat===c))).join('');
drawPal();