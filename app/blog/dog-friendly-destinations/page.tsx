import { generateMetadata as generateMetadataHelper } from '@/lib/metadata'
import BlogTemplate, { createBlogMetadata } from '@/components/blog-template'
import { BlogArticleData } from '@/types/blog'

const articleData: BlogArticleData = {
  title: "Best Dog-Friendly Destinations: 10 Places Where Your Dog Is Truly Welcome",
  description: "Discover the best dog-friendly destinations in Europe and North America, with practical tips on trains, flights, beaches, hikes and rules for traveling with a dog.",
  keywords: ["dog friendly destinations", "dog friendly vacation", "best places to travel with a dog", "dog friendly travel", "dog friendly holidays europe", "pet friendly destinations", "traveling with a dog", "dog friendly cities", "dog friendly national parks", "flying with a dog"],
  canonicalSlug: "dog-friendly-destinations",

  ogImage: "/images/blog/Dog friendly destinations.jpg",
  ogImageAlt: "Happy dog sitting on an alpine hiking trail with snowy Swiss mountains in the background",

  publishDate: "2026-12-07",
  author: "Sarah S.",
  readTime: "15 min read",
  category: "Pet Travel",
  categoryColor: "green",

  heroImage: "/images/blog/Dog friendly destinations.jpg",
  heroImageAlt: "Happy dog sitting on an alpine hiking trail with snowy Swiss mountains in the background",
  excerpt: "The first time we traveled with our dog, I packed three bags for him and one for me. Here is where dogs are genuinely welcome, and what I wish I had known before we left.",

  sections: [
    {
      type: 'paragraph',
      content: "The first time we traveled with Miso, our 20-kilo rescue mutt, I spent more time researching dog rules than restaurants."
    },
    {
      type: 'paragraph',
      content: "Can he come on the train? Will the hotel actually let him in the room, or just tolerate him in the lobby? Is there a beach where he can run, or will we get fined for stepping on the sand?"
    },
    {
      type: 'paragraph',
      content: "Here is what I learned after several trips with a dog across Europe and North America: some places say they are dog friendly. Others actually are."
    },
    {
      type: 'paragraph',
      content: "In the truly dog-friendly destinations, your dog rides the train, lies under the table at dinner, and gets a water bowl before you get a menu. In the others, you spend the whole trip looking for the one park where he is allowed."
    },
    {
      type: 'paragraph',
      content: "This guide covers the ten places where traveling with a dog felt easy, not just possible. With honest notes on rules, costs, and the things that can catch you out."
    },

    {
      type: 'heading',
      content: 'What Actually Makes a Destination Dog Friendly?'
    },
    {
      type: 'paragraph',
      content: "A pet-friendly hotel sign is not enough. A dog-friendly destination is one where your dog can be part of your day, not parked in a room waiting for you. Before choosing where to go, I now look at six things:"
    },
    {
      type: 'list',
      content: [
        "<strong>Public transport</strong> — Can your dog ride trains, buses and boats? Does a large dog need a ticket or a muzzle?",
        "<strong>Restaurants and cafés</strong> — Are dogs allowed inside, or only on terraces?",
        "<strong>Green space and trails</strong> — Are there off-leash areas? Are dogs allowed on hiking trails and in national parks?",
        "<strong>Beaches</strong> — Many beaches ban dogs in summer. Year-round dog beaches are gold.",
        "<strong>Accommodation</strong> — Real dog-friendly stays don't limit you to one tiny pet room with a heavy nightly fee.",
        "<strong>Local attitude</strong> — In some cultures, a calm dog is welcome almost everywhere. In others, it is tolerated at best."
      ]
    },
    {
      type: 'paragraph',
      content: "The destinations below score well on most of these. None is perfect. All of them are much easier with a dog than average."
    },

    {
      type: 'heading',
      content: '1. The Swiss Alps and Zermatt, Switzerland'
    },
    {
      type: 'paragraph',
      content: "Switzerland might be the most relaxed country in Europe about dogs on public transport. Dogs ride trains, PostBuses, lake boats and most mountain railways and cable cars. Small dogs in a carrier usually travel free. Bigger dogs need a ticket, and if you are moving around all day, the SBB dog day pass (Hunde-Tageskarte) is usually the better deal."
    },
    {
      type: 'paragraph',
      content: "In <a href=\"https://www.trydetour.com/switzerland/the-swiss-alps\" class=\"text-blue-600 hover:text-blue-800 underline\" target=\"_blank\" rel=\"noopener noreferrer\">the Swiss Alps</a>, that means you can take the train up, hike down, and catch a boat back without ever needing a car. <a href=\"https://www.trydetour.com/switzerland/zermatt\" class=\"text-blue-600 hover:text-blue-800 underline\" target=\"_blank\" rel=\"noopener noreferrer\">Zermatt</a> is car-free, trails start right from the village, and plenty of hotels there accept dogs."
    },
    {
      type: 'paragraph',
      content: "The part I didn't expect: cows. Alpine pastures are full of mother cows with calves, and they can be protective around dogs. The Swiss advice is simple. Keep your dog close and on a leash near cattle, walk calmly around the herd, and if a cow charges, let go of the leash. Your dog is faster than you."
    },
    {
      type: 'list',
      content: [
        "<strong>Best for:</strong> hiking, scenic train rides, lake swims",
        "<strong>Getting around:</strong> trains, PostBuses, boats and most cable cars accept dogs",
        "<strong>Watch out for:</strong> cattle on alpine pastures, hotel dog fees, leash rules in forests during spring breeding season in some cantons"
      ]
    },

    {
      type: 'image',
      content: '/images/blog/Dog on Swiss train.jpg',
      imageAlt: 'Calm dog lying on the floor of a Swiss train with an alpine lake visible through the window',
      imageCaption: "In Switzerland and Germany, dogs on trains are so normal that nobody looks twice."
    },

    {
      type: 'heading',
      content: '2. Berlin and the Black Forest, Germany'
    },
    {
      type: 'paragraph',
      content: "Germany is quietly one of the best countries in the world to travel with a dog. Dogs go to beer gardens, cafés, many shops and onto Deutsche Bahn trains. Small dogs travel free in a carrier. Larger dogs typically need a ticket and should be leashed and muzzled on board."
    },
    {
      type: 'paragraph',
      content: "<a href=\"https://www.trydetour.com/germany/berlin\" class=\"text-blue-600 hover:text-blue-800 underline\" target=\"_blank\" rel=\"noopener noreferrer\">Berlin</a> is the city version of this. You will see dogs on the U-Bahn, under café tables in Kreuzberg, and running free in the Grunewald, a huge forest on the west side of the city with a large designated off-leash zone and a lake where dogs swim all summer."
    },
    {
      type: 'paragraph',
      content: "For a slower trip, the <a href=\"https://www.trydetour.com/germany/black-forest\" class=\"text-blue-600 hover:text-blue-800 underline\" target=\"_blank\" rel=\"noopener noreferrer\">Black Forest</a> is ideal. Thousands of kilometers of marked trails, small guesthouses that genuinely like dogs, and village inns where nobody blinks when a muddy dog walks in after a hike."
    },
    {
      type: 'list',
      content: [
        "<strong>Best for:</strong> city breaks, forest hikes, beer gardens",
        "<strong>Getting around:</strong> trains, U-Bahn, S-Bahn and trams all accept dogs",
        "<strong>Watch out for:</strong> muzzle rules on public transport, restrictions on listed breeds in some German states"
      ]
    },

    {
      type: 'heading',
      content: '3. Paris and Brittany, France'
    },
    {
      type: 'paragraph',
      content: "France has a reputation for dogs in restaurants, and it is deserved. In most cafés and many restaurants, a calm dog under the table is completely normal. Some waiters bring water before they bring the menu."
    },
    {
      type: 'paragraph',
      content: "<a href=\"https://www.trydetour.com/france/paris\" class=\"text-blue-600 hover:text-blue-800 underline\" target=\"_blank\" rel=\"noopener noreferrer\">Paris</a> is more dog friendly than it looks. Small dogs can ride the Metro in a bag, and larger dogs are generally allowed on the Metro and RER on a leash and muzzled. Not every park allows dogs, so check the sign at the gate. The Bois de Boulogne and the Bois de Vincennes are your best bet for long walks."
    },
    {
      type: 'paragraph',
      content: "Then head west. <a href=\"https://www.trydetour.com/france/brittany\" class=\"text-blue-600 hover:text-blue-800 underline\" target=\"_blank\" rel=\"noopener noreferrer\">Brittany</a> has a wild, granite coastline and the GR34, a footpath that follows the old customs officers' trail for hundreds of kilometers. Miso's favorite week of all our trips was here, in October, when the beaches were empty and the summer dog bans were over."
    },
    {
      type: 'paragraph',
      content: "That is the catch with the French coast. Many beaches ban dogs in high season, roughly June to September. Rules are set town by town, so read the sign at each beach entrance. Outside summer, most of the coast opens up again."
    },
    {
      type: 'list',
      content: [
        "<strong>Best for:</strong> food, city breaks, coastal walks",
        "<strong>Getting around:</strong> Metro, RER and regional trains",
        "<strong>Watch out for:</strong> summer beach bans, and France's restrictions on certain dog categories (some breeds can't enter the country at all)"
      ]
    },

    {
      type: 'image',
      content: '/images/blog/Dog friendly pub Cornwall.jpg',
      imageAlt: 'Spaniel resting under a wooden table in a cozy Cornish pub with a water bowl on the floor',
      imageCaption: "In the UK countryside, the dog-friendly pub is an institution. Water bowl included."
    },

    {
      type: 'heading',
      content: '4. Cornwall and the Lake District, United Kingdom'
    },
    {
      type: 'paragraph',
      content: "If there is one country where the pub is basically a dog's living room, it is the UK. Country pubs with water bowls by the door are the norm, and many keep a jar of dog biscuits behind the bar."
    },
    {
      type: 'paragraph',
      content: "<a href=\"https://www.trydetour.com/united-kingdom/cornwall\" class=\"text-blue-600 hover:text-blue-800 underline\" target=\"_blank\" rel=\"noopener noreferrer\">Cornwall</a> combines this with the South West Coast Path and dozens of coves. Like France, many popular beaches have dog restrictions in summer, but plenty stay dog friendly all year."
    },
    {
      type: 'paragraph',
      content: "The <a href=\"https://www.trydetour.com/united-kingdom/lake-district\" class=\"text-blue-600 hover:text-blue-800 underline\" target=\"_blank\" rel=\"noopener noreferrer\">Lake District</a> is the hiking version: fells, lakes, and village pubs with a fire and a sleeping dog in front of it. Just keep your dog on a lead around sheep, especially during lambing season in spring."
    },
    {
      type: 'paragraph',
      content: "Getting there is the tricky part. Dogs entering Great Britain need a microchip, a rabies vaccination, the right health document and, from most countries, a tapeworm treatment given by a vet between 24 hours and 5 days before you arrive. Eurostar doesn't carry pets (only assistance dogs), so most people coming from mainland Europe drive with Le Shuttle or take a ferry."
    },
    {
      type: 'list',
      content: [
        "<strong>Best for:</strong> pubs, coastal paths, hill walking",
        "<strong>Getting around:</strong> a car is easiest, but dogs also ride most trains",
        "<strong>Watch out for:</strong> livestock, summer beach restrictions, Great Britain's entry rules"
      ]
    },

    {
      type: 'heading',
      content: '5. The Dolomites and Tuscany, Italy'
    },
    {
      type: 'paragraph',
      content: "Italians love dogs, and it shows. In the <a href=\"https://www.trydetour.com/italy/dolomites\" class=\"text-blue-600 hover:text-blue-800 underline\" target=\"_blank\" rel=\"noopener noreferrer\">Dolomites</a>, lifts and cable cars usually accept dogs, sometimes with a muzzle and a small ticket. Many mountain huts (rifugi) welcome dogs for lunch, though overnight rules vary, so ask before you book."
    },
    {
      type: 'paragraph',
      content: "<a href=\"https://www.trydetour.com/italy/tuscany\" class=\"text-blue-600 hover:text-blue-800 underline\" target=\"_blank\" rel=\"noopener noreferrer\">Tuscany</a> is the slower option. Agriturismi (farm stays) are often happy to host dogs, and long walks between vineyards and cypress-lined roads are about as relaxing as dog travel gets."
    },
    {
      type: 'paragraph',
      content: "On trains, small dogs in a carrier generally travel free, while larger dogs usually need a ticket and must be leashed and muzzled. In towns, you are generally expected to carry a muzzle with you, even if your dog doesn't wear it."
    },
    {
      type: 'paragraph',
      content: "Beaches are mostly run by private beach clubs, and many ban dogs in summer. The good news: there is a growing number of dedicated dog beaches (look for spiaggia per cani or bau beach) along the coast, with shade, water bowls and sometimes even dog showers."
    },
    {
      type: 'list',
      content: [
        "<strong>Best for:</strong> mountain hikes, countryside stays",
        "<strong>Getting around:</strong> car for the countryside, trains between cities",
        "<strong>Watch out for:</strong> muzzle rules, summer heat, beach club restrictions"
      ]
    },

    {
      type: 'heading',
      content: '6. Amsterdam and Texel, Netherlands'
    },
    {
      type: 'paragraph',
      content: "<a href=\"https://www.trydetour.com/netherlands/amsterdam\" class=\"text-blue-600 hover:text-blue-800 underline\" target=\"_blank\" rel=\"noopener noreferrer\">Amsterdam</a> is flat, compact and full of dogs. Many cafés, especially the old brown cafés, are happy to have them inside. The Amsterdamse Bos, the big forest on the south edge of the city, has wide areas where dogs can run off-leash, and several city parks have off-leash zones."
    },
    {
      type: 'paragraph',
      content: "On Dutch trains, small dogs in a bag travel free. Larger dogs need a dog day ticket (Dagkaart Hond), which is cheap and valid all day."
    },
    {
      type: 'paragraph',
      content: "For a beach break, take the ferry to <a href=\"https://www.trydetour.com/netherlands/texel\" class=\"text-blue-600 hover:text-blue-800 underline\" target=\"_blank\" rel=\"noopener noreferrer\">Texel</a>, the largest of the Wadden Islands. Wide beaches, dunes and quiet cycle paths. Where dogs can run off-leash depends on the season and the section of beach, so follow the signs."
    },
    {
      type: 'list',
      content: [
        "<strong>Best for:</strong> city breaks, beach walks, easy cycling",
        "<strong>Getting around:</strong> trains, trams and ferries",
        "<strong>Watch out for:</strong> bikes everywhere (keep the leash short), seasonal beach rules"
      ]
    },

    {
      type: 'image',
      content: '/images/blog/Dog hiking Banff.jpg',
      imageAlt: 'Dog on a leash on a forest trail above a turquoise glacial lake in the Canadian Rockies',
      imageCaption: "Unlike most US national parks, Banff welcomes leashed dogs on most of its trails."
    },

    {
      type: 'heading',
      content: '7. Banff National Park and Canmore, Canada'
    },
    {
      type: 'paragraph',
      content: "Here is something many travelers don't know: Canadian national parks are far more dog friendly than US ones. In <a href=\"https://www.trydetour.com/canada/banff-national-park\" class=\"text-blue-600 hover:text-blue-800 underline\" target=\"_blank\" rel=\"noopener noreferrer\">Banff National Park</a>, dogs are welcome on most trails, as long as they stay on a leash at all times."
    },
    {
      type: 'paragraph',
      content: "The leash rule isn't bureaucracy. Banff has elk, bears, wolves and cougars. An off-leash dog can provoke a wildlife encounter and then run straight back to you with the problem behind it. Some trails also have seasonal restrictions because of bear activity, so check before you set out."
    },
    {
      type: 'paragraph',
      content: "Base yourself in <a href=\"https://www.trydetour.com/canada/canmore\" class=\"text-blue-600 hover:text-blue-800 underline\" target=\"_blank\" rel=\"noopener noreferrer\">Canmore</a>, just outside the park gates. It is calmer than Banff town, has dog-friendly patios and off-leash areas, and puts you minutes from trailheads."
    },
    {
      type: 'list',
      content: [
        "<strong>Best for:</strong> mountain hikes, lakes, wildlife",
        "<strong>Getting around:</strong> car",
        "<strong>Watch out for:</strong> wildlife, trail closures, cold glacial water"
      ]
    },

    {
      type: 'heading',
      content: '8. Acadia National Park, Maine, USA'
    },
    {
      type: 'paragraph',
      content: "Most US national parks are tough on dogs. Pets are usually limited to roads, campgrounds and a few paved paths. <a href=\"https://www.trydetour.com/united-states/acadia-region\" class=\"text-blue-600 hover:text-blue-800 underline\" target=\"_blank\" rel=\"noopener noreferrer\">Acadia</a> is the great exception. According to the National Park Service, pets are allowed on 100 miles of hiking trails and 45 miles of carriage roads in the park."
    },
    {
      type: 'paragraph',
      content: "The carriage roads are perfect for dogs: wide, gravel, car-free, with stone bridges and ocean views. A few trails with iron rungs and ladders, like the Precipice and the Beehive, are closed to pets. Sand Beach and Echo Lake are off-limits to dogs in summer, and leashes can't be longer than 6 feet."
    },
    {
      type: 'paragraph',
      content: "Bar Harbor, the town next to the park, is full of dog-friendly patios and shops. Come in September or early October for cooler weather and fall colors."
    },
    {
      type: 'list',
      content: [
        "<strong>Best for:</strong> coastal hikes, car-free carriage roads",
        "<strong>Getting around:</strong> car, or the seasonal park shuttle (check its pet rules)",
        "<strong>Watch out for:</strong> ladder trails, summer beach and lake closures"
      ]
    },

    {
      type: 'heading',
      content: '9. Portland, Oregon, USA'
    },
    {
      type: 'paragraph',
      content: "<a href=\"https://www.trydetour.com/united-states/portland\" class=\"text-blue-600 hover:text-blue-800 underline\" target=\"_blank\" rel=\"noopener noreferrer\">Portland</a> might be the most dog-obsessed city in the US. Brewery patios welcome dogs, city parks have dozens of off-leash areas, and Forest Park offers around 80 miles of trails inside city limits (leash required)."
    },
    {
      type: 'paragraph',
      content: "It is also a great base for day trips. The Columbia River Gorge is a short drive east, and the Oregon coast, about 90 minutes away, has long stretches of beach where dogs are welcome, with seasonal restrictions in some areas to protect nesting birds."
    },
    {
      type: 'list',
      content: [
        "<strong>Best for:</strong> city life with a dog, breweries, forest trails",
        "<strong>Getting around:</strong> car, with walkable neighborhoods",
        "<strong>Watch out for:</strong> rain (bring a towel for the car)"
      ]
    },

    {
      type: 'image',
      content: '/images/blog/Dog beach California.jpg',
      imageAlt: 'Happy dogs running off-leash on a wide California beach at sunset',
      imageCaption: "California's off-leash dog beaches are some of the happiest places on earth, if you are a dog."
    },

    {
      type: 'heading',
      content: '10. San Diego and Carmel-by-the-Sea, California, USA'
    },
    {
      type: 'paragraph',
      content: "<a href=\"https://www.trydetour.com/united-states/san-diego\" class=\"text-blue-600 hover:text-blue-800 underline\" target=\"_blank\" rel=\"noopener noreferrer\">San Diego</a> is home to Ocean Beach Dog Beach, one of the first official off-leash dog beaches in the US. Coronado has its own dog beach too, and Fiesta Island in Mission Bay has a huge off-leash area. Add mild weather all year and plenty of patio dining, and it is hard to beat."
    },
    {
      type: 'paragraph',
      content: "Further north on the <a href=\"https://www.trydetour.com/united-states/central-california-coast\" class=\"text-blue-600 hover:text-blue-800 underline\" target=\"_blank\" rel=\"noopener noreferrer\">Central California Coast</a>, Carmel-by-the-Sea is a legend among dog owners. Dogs can run off-leash on Carmel Beach under voice control, and many shops, restaurants and inns in town welcome them. You will see water bowls outside half the doors on Ocean Avenue."
    },
    {
      type: 'list',
      content: [
        "<strong>Best for:</strong> beaches, year-round sunshine, road trips",
        "<strong>Getting around:</strong> car",
        "<strong>Watch out for:</strong> hot sand and pavement in summer, foxtails on dry trails"
      ]
    },

    {
      type: 'heading',
      content: 'Quick Comparison Table'
    },
    {
      type: 'html',
      content: `<div class="dogtrip-table-wrapper">
  <table class="dogtrip-comparison">
    <thead>
      <tr>
        <th>Destination</th>
        <th>Best For</th>
        <th>Dogs on Public Transport</th>
        <th>Off-Leash Options</th>
        <th>Watch Out For</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Swiss Alps & Zermatt</strong></td>
        <td>Hiking, train rides</td>
        <td>Yes, widely</td>
        <td>Trails (leash near cattle)</td>
        <td>Cows, hotel fees</td>
      </tr>
      <tr>
        <td><strong>Berlin & Black Forest</strong></td>
        <td>Cities, forests</td>
        <td>Yes, widely</td>
        <td>Grunewald, forests</td>
        <td>Muzzle rules</td>
      </tr>
      <tr>
        <td><strong>Paris & Brittany</strong></td>
        <td>Food, coast</td>
        <td>Yes</td>
        <td>Limited in Paris</td>
        <td>Summer beach bans</td>
      </tr>
      <tr>
        <td><strong>Cornwall & Lake District</strong></td>
        <td>Pubs, walking</td>
        <td>Yes</td>
        <td>Fells, many beaches</td>
        <td>Livestock, entry rules</td>
      </tr>
      <tr>
        <td><strong>Dolomites & Tuscany</strong></td>
        <td>Mountains, farm stays</td>
        <td>Yes, muzzle needed</td>
        <td>Dog beaches</td>
        <td>Beach clubs, heat</td>
      </tr>
      <tr>
        <td><strong>Amsterdam & Texel</strong></td>
        <td>City, beaches</td>
        <td>Yes, dog day ticket</td>
        <td>Amsterdamse Bos, beaches</td>
        <td>Bikes</td>
      </tr>
      <tr>
        <td><strong>Banff & Canmore</strong></td>
        <td>Mountain hikes</td>
        <td>Car needed</td>
        <td>Canmore off-leash areas</td>
        <td>Wildlife</td>
      </tr>
      <tr>
        <td><strong>Acadia</strong></td>
        <td>Coastal trails</td>
        <td>Car needed</td>
        <td>None in the park</td>
        <td>Ladder trails</td>
      </tr>
      <tr>
        <td><strong>Portland</strong></td>
        <td>City life, breweries</td>
        <td>Limited</td>
        <td>Dozens of city areas</td>
        <td>Rain</td>
      </tr>
      <tr>
        <td><strong>San Diego & Carmel</strong></td>
        <td>Beaches</td>
        <td>Car needed</td>
        <td>Dog beaches</td>
        <td>Hot sand, foxtails</td>
      </tr>
    </tbody>
  </table>
</div>

<style>
.dogtrip-table-wrapper {
  overflow-x: auto;
  margin: 2rem 0;
}

.dogtrip-comparison {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.95rem;
}

.dogtrip-comparison th {
  background-color: #4f46e5;
  color: white;
  padding: 0.875rem 1rem;
  text-align: left;
  font-weight: 600;
}

.dogtrip-comparison td {
  padding: 0.75rem 1rem;
  border-bottom: 1px solid #e5e7eb;
  vertical-align: top;
}

.dogtrip-comparison tbody tr:hover {
  background-color: #eef2ff;
}

@media (max-width: 640px) {
  .dogtrip-comparison th,
  .dogtrip-comparison td {
    padding: 0.5rem 0.625rem;
    font-size: 0.875rem;
  }
}
</style>`
    },

    {
      type: 'heading',
      content: 'How to Get There: Flying, Driving and Trains With a Dog'
    },
    {
      type: 'paragraph',
      content: "The destination is the fun part. The journey is where most dog trips go wrong."
    },

    {
      type: 'heading3',
      content: 'Flying with a dog'
    },
    {
      type: 'paragraph',
      content: "Most airlines only allow small dogs in the cabin, usually around 8 kg (about 17 lb) including the carrier. Larger dogs travel in the hold in an approved crate, and some airlines don't carry them at all. Snub-nosed breeds like pugs, bulldogs and boxers face extra restrictions because they are more likely to have breathing problems."
    },
    {
      type: 'paragraph',
      content: "The crate is where people get it wrong. Airlines size travel kennels using the IATA formula, based on your dog's length, elbow height, width and standing height. If the crate is too small, your dog can be refused at check-in. Before buying one, use an <a href=\"https://www.pawcraftplan.com/tools/airline-dog-crate-size-calculator\" class=\"text-blue-600 hover:text-blue-800 underline\" target=\"_blank\" rel=\"noopener noreferrer\">airline dog crate size calculator</a>: you enter four measurements and it gives you the minimum IATA kennel size, plus a flight-day checklist. Then confirm with your airline, because each one adds its own rules."
    },

    {
      type: 'heading3',
      content: 'Driving'
    },
    {
      type: 'paragraph',
      content: "If you can drive, drive. It is the least stressful option for most dogs, especially within Europe. Use a crash-tested harness or a secured crate, stop every two to three hours, and never leave your dog in a parked car in warm weather, even for a few minutes."
    },

    {
      type: 'heading3',
      content: 'Trains'
    },
    {
      type: 'paragraph',
      content: "Europe is the champion here. Switzerland, Germany, Austria, the Netherlands, France and Italy all let dogs ride trains, usually free for small dogs in a carrier and with a reduced ticket for larger ones. In the US, Amtrak accepts small dogs and cats (up to 20 lb including the carrier) on many routes for a fee."
    },

    {
      type: 'heading',
      content: 'Paperwork: What Your Dog Needs to Travel'
    },
    {
      type: 'paragraph',
      content: "This is the boring part. It is also the part that can end your trip at the border. The basics:"
    },
    {
      type: 'list',
      content: [
        "<strong>Microchip</strong> — An ISO-standard microchip, implanted before the rabies vaccination.",
        "<strong>Rabies vaccination</strong> — For travel within the EU, the first vaccination must be given at least 21 days before you travel.",
        "<strong>Pet passport or health certificate</strong> — EU residents can get an EU pet passport from their vet. Travelers from outside the EU usually need an animal health certificate.",
        "<strong>Tapeworm treatment</strong> — Required for dogs entering Great Britain, Ireland, Finland, Malta and Norway, given 1 to 5 days before arrival.",
        "<strong>US entry rules</strong> — Since 2024, dogs entering the United States must meet CDC requirements, including a minimum age of 6 months and a microchip.",
        "<strong>Breed restrictions</strong> — Some countries, including France, Germany and the UK, restrict certain breeds. Check before you book."
      ]
    },
    {
      type: 'paragraph',
      content: "Rules change. Check official government sources a few weeks before you go. Some requirements, like rabies blood tests when traveling from certain countries, take months to complete."
    },

    {
      type: 'heading',
      content: 'What to Pack for a Trip With Your Dog'
    },
    {
      type: 'paragraph',
      content: "After forgetting something important on almost every early trip, this is the list I now go through before leaving home."
    },
    {
      type: 'list',
      content: [
        "<strong>Their usual food</strong> — A sudden change of diet on top of travel stress is a recipe for an upset stomach. Bring enough for the first few days at least.",
        "<strong>Collapsible water bowl</strong> — Light, packable, and you will use it ten times a day.",
        "<strong>Leash, plus a spare</strong> — Leashes get lost, chewed and left at cafés.",
        "<strong>Muzzle</strong> — Required on public transport in several countries, even for friendly dogs. Get your dog used to it at home first.",
        "<strong>ID tag with your phone number</strong> — Include the country code.",
        "<strong>Copies of documents</strong> — Pet passport, vaccination records, and a photo of each on your phone.",
        "<strong>Tick and flea prevention</strong> — Ticks are common in forests and alpine meadows across Europe and North America.",
        "<strong>An old towel</strong> — For wet paws, sandy fur and hotel rooms you want to leave clean.",
        "<strong>A blanket or bed that smells like home</strong> — It helps a lot in a new place.",
        "<strong>Poop bags</strong> — More than you think you need.",
        "<strong>Small first-aid kit</strong> — Tweezers, bandage, saline, and the number of a local vet at your destination."
      ]
    },

    {
      type: 'heading',
      content: 'FAQ About Dog-Friendly Travel'
    },

    {
      type: 'heading3',
      content: 'What is the most dog-friendly country in Europe?'
    },
    {
      type: 'paragraph',
      content: "Switzerland and Germany are hard to beat. Dogs ride public transport, go into restaurants and shops, and are a normal part of daily life. France is excellent for restaurants and cafés, and the UK for pubs and walking. Italy and the Netherlands are close behind."
    },

    {
      type: 'heading3',
      content: 'Can dogs go on trains in Europe?'
    },
    {
      type: 'paragraph',
      content: "Yes, in most countries. Small dogs in a carrier usually travel free, while larger dogs need a ticket and often a leash and muzzle. The main exception that catches people out is Eurostar, which doesn't carry pets between mainland Europe and London."
    },

    {
      type: 'heading3',
      content: 'Which US national parks allow dogs on trails?'
    },
    {
      type: 'paragraph',
      content: "Acadia in Maine is the standout, with 100 miles of trails and 45 miles of carriage roads open to leashed pets. Shenandoah and Cuyahoga Valley also allow leashed dogs on most of their trails. In most other national parks, dogs are limited to roads, campgrounds and developed areas."
    },

    {
      type: 'heading3',
      content: 'Do dog-friendly hotels charge extra?'
    },
    {
      type: 'paragraph',
      content: "Often, yes. It can be a nightly fee or a one-time cleaning fee, and some hotels have weight limits or only allow dogs in certain rooms. Always ask before you book, and get the answer in writing."
    },

    {
      type: 'heading3',
      content: 'How do I prepare my dog for travel?'
    },
    {
      type: 'paragraph',
      content: "Start weeks before. Practice short car or train rides, visit busy cafés, and get your dog used to the crate or muzzle at home. A dog that walks calmly on a leash and can settle on a mat in a new place will make every part of the trip easier."
    },

    {
      type: 'heading3',
      content: 'Is it better to drive or fly with a dog?'
    },
    {
      type: 'paragraph',
      content: "Driving is almost always easier on the dog. If you have to fly, choose direct flights, avoid extreme temperatures, and make sure the crate meets airline requirements before you get to the airport."
    },

    {
      type: 'heading',
      content: 'Final Thoughts'
    },
    {
      type: 'paragraph',
      content: "Traveling with a dog changes the way you travel."
    },
    {
      type: 'paragraph',
      content: "You walk more. You slow down. You end up talking to strangers who want to say hello."
    },
    {
      type: 'paragraph',
      content: "Choose a place where your dog is truly welcome, sort the paperwork early, and leave room in the plan for long walks."
    },
    {
      type: 'paragraph',
      content: "Miso still doesn't care about the view from the top. But he loves the walk to get there. And honestly? So do we."
    },

    {
      type: 'heading',
      content: 'Sources'
    },
    {
      type: 'paragraph',
      content: "Rules for traveling with pets change often. These are the sources used for this guide, and the ones worth checking before you go:"
    },
    {
      type: 'list',
      content: [
        "<a href=\"https://www.gov.uk/bring-pet-to-great-britain\" class=\"text-blue-600 hover:text-blue-800 underline\" target=\"_blank\" rel=\"noopener noreferrer\">GOV.UK — Bring your pet dog, cat or ferret to Great Britain</a>: entry requirements and tapeworm treatment timing.",
        "<a href=\"https://www.nps.gov/acad/planyourvisit/pets.htm\" class=\"text-blue-600 hover:text-blue-800 underline\" target=\"_blank\" rel=\"noopener noreferrer\">National Park Service — Pets in Acadia National Park</a>: trails and areas open and closed to pets.",
        "<a href=\"https://food.ec.europa.eu/animals/live-animal-movements/dogs-cats-and-ferrets_en\" class=\"text-blue-600 hover:text-blue-800 underline\" target=\"_blank\" rel=\"noopener noreferrer\">European Commission — Dogs, cats and ferrets</a>: EU pet passport and travel rules.",
        "<a href=\"https://www.pawcraftplan.com\" class=\"text-blue-600 hover:text-blue-800 underline\" target=\"_blank\" rel=\"noopener noreferrer\">PawCraft</a>: personalized dog training plans and free dog tools, including the airline crate size calculator mentioned above."
      ]
    }
  ],

  cta: {
    title: "Plan Your Dog-Friendly Trip",
    description: "Compare destinations, find the best time to visit, and build an itinerary that works for you and your dog.",
    buttonText: "Start Planning",
    buttonLink: "https://www.trydetour.com/travel-planner"
  }
}

const metadataConfig = createBlogMetadata(articleData)
export const metadata = generateMetadataHelper(metadataConfig)

export default function DogFriendlyDestinationsPage() {
  return <BlogTemplate articleData={articleData} />
}
