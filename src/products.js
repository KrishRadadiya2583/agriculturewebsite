import React from "react";
import { useState } from "react";
import "./product.css";
import whete from './photo/whete.jpeg'
import rice from './photo/rice.jpg'
import maize from './photo/maize.jpg'
import barly from './photo/barly.jpg'
import oats from './photo/oats.jpg'
import millet from './photo/millet.jpg'
import Sorghum from './photo/sorghum.jpg'
import rye from './photo/rye.jpg'
import quinoa from './photo/quinoa.jpg'
import buckwhete from './photo/buckwhete.jpg'
import tometo from './photo/tometo.jpg'
import poteto from './photo/poteto.jpg'
import carrot from './photo/carrot.jpg'
import cabbage from './photo/cabbage.jpg'
import onion from './photo/onion.jpg'
import palak from './photo/palak.jpeg'
import cucumber from './photo/cucumber.jpg'
import peas from './photo/peas.jpg'
import brinjal from './photo/brinjal.jpeg'
import ladyfinger from './photo/ladyfinger.jpg'
import mango from './photo/mango.jpg'
import banana from './photo/banana.jpg'
import apple from './photo/apple.jpg'
import papaya from './photo/papaya.jpg'
import grapes from './photo/grapes.jpg'
import guava from './photo/guava.jpeg'
import dadam from './photo/dadam.jpg'
import pineapple from './photo/pineapple.jpg'
import strawbarry from './photo/strawbarry.jpg'
import watermelon from './photo/watermelon.jpeg'
import almond from './photo/almond.jpg'
import cashew from './photo/cashew.jpg'
import walnut  from './photo/walnut.jpg'
import pista from './photo/pista.jpg'
import hazelnut from './photo/hazelnut.jpg'
import macadamia from './photo/macadamia.jpg'
import pecan from './photo/pecan.jpg'
import chestnut from './photo/chestnut.jpg'
import brazilnut from './photo/brazilnut.jpg'
import coconut from './photo/coconut.jpg'
import chana from './photo/chana.jpg'
import urad from './photo/urad.jpg'
import moong from './photo/moong.jpg'
import masur from './photo/masur.jpg'
import tur from './photo/tur.jpg'
import rajma from './photo/rajma.jpg'
import chora from './photo/chora.jpg'
import horsegram from './photo/horsegram.jpg'
import chanadal from './photo/chanadal.jpg'
import soyabin from './photo/soyabin.jpg'
import sunflower from './photo/sunflower.jpg'
import groundnut from './photo/groundnut.jpg'
import mustard from './photo/musturd.jpg'
import sesame from './photo/sesame.jpg'
import castor from './photo/castor.jpg'
import safflower from './photo/safflower.jpg'
import linsead from './photo/linsead.jpg'
import nigersead from './photo/nigersead.jpg'
import jatropa from './photo/jatropa.jpeg'
import haldi from  './photo/haldi.jpg'
import coriender from  './photo/coriender.jpg'
import ginger from  './photo/ginger.jpg'
import cumin from  './photo/cumin.jpg'
import cardamon from  './photo/cadramon.jpg'
import clove from  './photo/clove.jpg'
import blackpaper from  './photo/blackpaper.jpg'
import fenugreek from  './photo/fenugreek.jpg'
import saffron from  './photo/saffron.jpg'
import tulsi from  './photo/tulsi.jpg'
import alovera from  './photo/alovera.jpg'
import neem from  './photo/neem.jpg'
import mint from  './photo/mint.jpg'
import lemongrass from  './photo/lemongrass.jpg'
import aswagandha from './photo/aswagandha.jpg'
import brahmi from  './photo/brahmi.jpg'
import stevia from  './photo/steviya.jpeg'
import ginseng from  './photo/ginseng.jpg'
import curryleaves from  './photo/cuuryleaves.jpg'



const productsData = {
  grains: [
    {
      name: "Wheat (ઘઉં)",
      image:whete,
      soil: "Loamy soil, good drainage",
      time: "120 days",
      procedure: "Sow in rows 15-20 cm apart, water moderately, harvest when golden brown."
    },
    {
      name: "Rice (ચોખા)",
      image: rice,
      soil: "Clayey soil, water-retentive",
      time: "150 days",
      procedure: "Flood field, transplant seedlings, maintain water, harvest after maturity."
    },
    {
      name: "Maize (મકાઈ)",
      image: maize,
      soil: "Well-drained sandy loam",
      time: "90-100 days",
      procedure: "Sow directly, ensure sunlight, water regularly, harvest cobs when mature."
    },
    {
      name: "Barley (જઉં)",
      image: barly,
      soil: "Loamy or sandy soil",
      time: "90-100 days",
      procedure: "Broadcast seeds, water lightly, harvest when spikes turn yellow."
    },
    {
      name: "Oats",
      image: oats,
      soil: "Well-drained loam",
      time: "120 days",
      procedure: "Sow in cool season, irrigate lightly, harvest when grain hardens."
    },
    {
      name: "Millet (બાજરી)",
      image:millet,
      soil: "Sandy loam",
      time: "60-70 days",
      procedure: "Sow directly, minimal irrigation, harvest when heads are dry."
    },
    {
      name: "Sorghum (જુવાર)",
      image: Sorghum,
      soil: "Sandy or loamy",
      time: "110-120 days",
      procedure: "Sow seeds 3-4 cm deep, irrigate moderately, harvest dry heads."
    },
    {
      name: "Rye (રાઈ)",
      image: rye,
      soil: "Well-drained fertile soil",
      time: "120 days",
      procedure: "Plant in rows, moderate watering, harvest after spikes turn brown."
    },
    {
      name: "Quinoa",
      image: quinoa,
      soil: "Loamy sandy soil",
      time: "90-120 days",
      procedure: "Sow shallowly, moderate water, harvest seeds when dry."
    },
    {
      name: "Buckwheat (કૂટ્ટો) ",
      image: buckwhete,
      soil: "Well-drained sandy loam",
      time: "70-90 days",
      procedure: "Sow in warm season, minimal irrigation, harvest when seeds are firm."
    }
  ],

  vegetables: [
    {
      name: "Tomato (ટામેટા)",
      image:tometo,
      soil: "Well-drained loamy",
      time: "60-85 days",
      procedure: "Transplant seedlings, water regularly, harvest ripe fruits."
    },
    {
      name: "Potato (બટાકા)",
      image: poteto,
      soil: "Sandy loam",
      time: "90-120 days",
      procedure: "Plant tubers, cover with soil, water moderately, harvest mature tubers."
    },
    {
      name: "Carrot (ગાજર)",
      image: carrot,
      soil: "Loose sandy loam",
      time: "70-80 days",
      procedure: "Sow seeds directly, thin seedlings, harvest when roots mature."
    },
    {
      name: "Cabbage (કોબી)",
      image: cabbage,
      soil: "Fertile loamy soil",
      time: "80-180 days",
      procedure: "Transplant seedlings, water moderately, harvest firm heads."
    },
    {
      name: "Onion (ડુંગળી)",
      image: onion,
      soil: "Sandy loam",
      time: "100-120 days",
      procedure: "Plant sets or seeds, water lightly, harvest when tops fall over."
    },
    {
      name: "Spinach (પાલક)",
      image: palak,
      soil: "Moist fertile soil",
      time: "40-50 days",
      procedure: "Sow directly, keep soil moist, harvest leaves continuously."
    },
    {
      name: "Cucumber (કાકડી)",
      image: cucumber,
      soil: "Sandy loam",
      time: "50-70 days",
      procedure: "Sow in warm season, water regularly, harvest young fruits."
    },
    {
      name: "Peas (વટાણા)",
      image: peas,
      soil: "Well-drained loam",
      time: "60-70 days",
      procedure: "Sow seeds in cool season, trellis plants, harvest pods."
    },
    {
      name: "Brinjal (Eggplant) (રીંગણ)",
      image:brinjal,
      soil: "Loamy soil",
      time: "100-120 days",
      procedure: "Transplant seedlings, water moderately, harvest ripe fruits."
    },
    {
      name: "Lady Finger (ભીંડા )",
      image: ladyfinger,
      soil: "Sandy loam",
      time: "50-60 days",
      procedure: "Sow in warm season, water regularly, harvest tender pods."
    }
  ],
  fruits: [
    {
      name: "Mango (કેરી)",
      image: mango,
      soil: "Well-drained alluvial soil",
      time: "150-180 days",
      procedure: "Plant grafted saplings, water moderately, harvest ripe fruits."
    },
    {
      name: "Banana (કેળા)",
      image: banana,
      soil: "Rich loamy soil",
      time: "9-12 months",
      procedure: "Plant suckers, irrigate regularly, harvest mature bunches."
    },
    {
      name: "Apple (સફરજન)",
      image: apple,
      soil: "Well-drained loamy soil",
      time: "150-180 days after flowering",
      procedure: "Plant in cool climates, prune regularly, harvest mature fruits."
    },
    {
      name: "Papaya (પપૈયા)",
      image: papaya,
      soil: "Sandy loam",
      time: "6-9 months",
      procedure: "Sow seeds, thin seedlings, harvest when fruits turn yellow."
    },
    {
      name: "Grapes (દ્રાક્ષ)",
      image: grapes,
      soil: "Light sandy loam",
      time: "120-150 days",
      procedure: "Plant cuttings, provide trellis support, harvest ripe bunches."
    },
    {
      name: "Guava (જામફળ)",
      image: guava,
      soil: "Well-drained loamy",
      time: "4-6 months after flowering",
      procedure: "Plant saplings, water moderately, harvest when fruits mature."
    },
    {
      name: "Pomegranate (દાડમ)",
      image: dadam,
      soil: "Light loamy soil",
      time: "150-180 days",
      procedure: "Plant in dry areas, water occasionally, harvest ripe fruits."
    },
    {
      name: "Pineapple (અનાનસ)",
      image: pineapple,
      soil: "Well-drained sandy loam",
      time: "15-18 months",
      procedure: "Plant crowns or suckers, water regularly, harvest when mature."
    },
    {
      name: "Strawberry (સ્ટ્રોબેરી)",
      image: strawbarry,
      soil: "Well-drained sandy loam",
      time: "90-120 days",
      procedure: "Plant runners, water regularly, harvest ripe fruits."
    },
    {
      name: "Watermelon (તરબૂચ)",
      image: watermelon,
      soil: "Sandy loam",
      time: "80-100 days",
      procedure: "Sow seeds directly, water moderately, harvest ripe melons."
    }
  ],

  nuts: [
    {
      name: "Almond (બદામ)",
      image: almond,
      soil: "Well-drained loamy soil",
      time: "7-8 months",
      procedure: "Plant grafted saplings, irrigate moderately, harvest mature nuts."
    },
    {
      name: "Cashew (કાજુ)",
      image: cashew,
      soil: "Sandy loam",
      time: "6-8 months",
      procedure: "Plant saplings, water occasionally, harvest nuts after ripening."
    },
    {
      name: "Walnut (અખરોટ)",
      image: walnut,
      soil: "Deep loamy soil",
      time: "7-8 months",
      procedure: "Plant in cold climates, water moderately, harvest mature nuts."
    },
    {
      name: "Pistachio (પિસ્તા)",
      image: pista,
      soil: "Sandy loam",
      time: "7-8 months",
      procedure: "Plant seedlings, water occasionally, harvest ripe nuts."
    },
    {
      name: "Hazelnut",
      image: hazelnut,
      soil: "Well-drained loam",
      time: "6-7 months",
      procedure: "Plant saplings, water moderately, harvest mature nuts."
    },
    {
      name: "Macadamia",
      image:macadamia,
      soil: "Deep fertile soil",
      time: "9-12 months",
      procedure: "Plant in warm climates, water moderately, harvest ripe nuts."
    },
    {
      name: "Pecan",
      image: pecan,
      soil: "Well-drained sandy loam",
      time: "7-8 months",
      procedure: "Plant grafted saplings, irrigate moderately, harvest mature nuts."
    },
    {
      name: "Chestnut",
      image: chestnut,
      soil: "Well-drained loamy soil",
      time: "7-8 months",
      procedure: "Plant seedlings, water moderately, harvest ripe nuts."
    },
    {
      name: "Brazil Nut (બ્રાઝિલ નટ)",
      image: brazilnut,
      soil: "Rich rainforest soil",
      time: "12 months",
      procedure: "Plant in tropical climates, water naturally, harvest mature nuts."
    },
    {
      name: "Coconut (નાળિયેર)",
      image: coconut,
      soil: "Sandy coastal soil",
      time: "12 months",
      procedure: "Plant seedlings, water regularly, harvest mature coconuts."
    }
  ],

  pulses: [
    {
      name: "Chickpea (ચણા)",
      image: chana,
      soil: "Well-drained loam",
      time: "100-120 days",
      procedure: "Sow seeds directly, water moderately, harvest when pods dry."
    },
    {
      name: "Lentil (મસૂર ની દાળ)",
      image: masur,
      soil: "Sandy loam",
      time: "80-110 days",
      procedure: "Sow seeds in cool season, water lightly, harvest dry pods."
    },
    {
      name: "Black Gram (Urad) (અડદ) ",
      image: urad,
      soil: "Sandy loam",
      time: "70-90 days",
      procedure: "Sow seeds directly, water occasionally, harvest mature pods."
    },
    {
      name: "Green Gram (Moong)(મગ)",
      image: moong,
      soil: "Sandy loam",
      time: "60-75 days",
      procedure: "Sow in warm season, water moderately, harvest ripe pods."
    },
    {
      name: "Pigeon Pea (Tur) (તુવેર)",
      image: tur,
      soil: "Well-drained loam",
      time: "150-180 days",
      procedure: "Sow seeds at start of monsoon, water as needed, harvest mature pods."
    },
    {
      name: "Kidney Bean (Rajma) (રાજમા)",
      image: rajma,
      soil: "Loamy soil",
      time: "90-120 days",
      procedure: "Sow seeds, water moderately, harvest mature pods."
    },
    {
      name: "Black-eyed Pea (Chora)",
      image: chora,
      soil: "Sandy loam",
      time: "60-90 days",
      procedure: "Sow seeds in warm season, water regularly, harvest pods."
    },
    {
      name: "Soybean (સોયાબીન)",
      image: soyabin,
      soil: "Well-drained fertile soil",
      time: "90-120 days",
      procedure: "Sow seeds directly, water moderately, harvest mature beans."
    },
    {
      name: "Horse Gram (કળથી) ",
      image: horsegram,
      soil: "Sandy loam",
      time: "80-100 days",
      procedure: "Sow seeds, minimal irrigation, harvest dry pods."
    },
    {
      name: "Bengal Gram (ચણાની દાળ)",
      image: chanadal,
      soil: "Loamy soil",
      time: "90-110 days",
      procedure: "Sow seeds, water occasionally, harvest mature pods."
    }
  ], oilseeds: [
    {
      name: "Sunflower (સૂર્યમુખી)",
      image: sunflower,
      soil: "Well-drained loamy soil",
      time: "80-120 days",
      procedure: "Sow seeds in full sun, water moderately, harvest mature heads."
    },
    {
      name: "Groundnut (મગફળી)",
      image: groundnut,
      soil: "Sandy loam",
      time: "100-130 days",
      procedure: "Sow directly, water regularly, harvest pods after leaves yellow."
    },
    {
      name: "Soybean (સોયાબીન)",
      image: soyabin,
      soil: "Fertile well-drained soil",
      time: "90-120 days",
      procedure: "Sow seeds, water moderately, harvest mature beans."
    },
    {
      name: "Mustard(સરસવ)",
      image: mustard,
      soil: "Well-drained loamy soil",
      time: "90-120 days",
      procedure: "Sow seeds in cool weather, water lightly, harvest pods."
    },
    {
      name: "Sesame(તલ)",
      image: sesame,
      soil: "Sandy loam",
      time: "80-100 days",
      procedure: "Sow seeds, minimal irrigation, harvest mature capsules."
    },
    {
      name: "Castor(એરંડા)",
      image: castor,
      soil: "Well-drained sandy loam",
      time: "120-180 days",
      procedure: "Sow seeds in warm climate, water occasionally, harvest seeds."
    },
    {
      name: "Linseed (અળસી)",
      image: linsead,
      soil: "Fertile loamy soil",
      time: "120 days",
      procedure: "Sow in cool weather, irrigate moderately, harvest mature pods."
    },
    {
      name: "Safflower (કુસુમ)",
      image: safflower,
      soil: "Well-drained sandy soil",
      time: "120-140 days",
      procedure: "Sow seeds in dry climate, water sparingly, harvest seeds."
    },
    {
      name: "Niger Seed",
      image: nigersead,
      soil: "Loamy soil",
      time: "90-100 days",
      procedure: "Sow directly, water occasionally, harvest mature seeds."
    },
    {
      name: "Jatropha",
      image: jatropa,
      soil: "Sandy wasteland",
      time: "9-12 months",
      procedure: "Plant cuttings, water occasionally, harvest seeds for oil."
    }
  ],

  spices: [
    {
      name: "Turmeric",
      image: haldi,
      soil: "Well-drained sandy loam",
      time: "7-9 months",
      procedure: "Plant rhizomes, irrigate regularly, harvest mature rhizomes."
    },
    {
      name: "Ginger",
      image: ginger,
      soil: "Loamy soil",
      time: "8-10 months",
      procedure: "Plant rhizomes, water regularly, harvest mature roots."
    },
    {
      name: "Cumin",
      image: cumin,
      soil: "Sandy loam",
      time: "100-120 days",
      procedure: "Sow in cool climate, irrigate moderately, harvest seeds."
    },
    {
      name: "Coriander",
      image: coriender,
      soil: "Well-drained loam",
      time: "40-45 days for leaves, 90-120 days for seeds",
      procedure: "Sow directly, water regularly, harvest leaves or seeds."
    },
    {
      name: "Cardamom",
      image: cardamon,
      soil: "Rich forest loam",
      time: "2-3 years",
      procedure: "Plant rhizomes, keep soil moist, harvest mature pods."
    },
    {
      name: "Clove",
      image: clove,
      soil: "Loamy coastal soil",
      time: "4-6 years",
      procedure: "Plant seedlings, water moderately, harvest dried flower buds."
    },
    {
      name: "Black Pepper",
      image: blackpaper,
      soil: "Loamy soil",
      time: "3-4 years",
      procedure: "Plant cuttings on supports, irrigate, harvest berries."
    },
    {
      name: "Fenugreek",
      image:fenugreek,
      soil: "Sandy loam",
      time: "30-40 days for leaves, 100-120 days for seeds",
      procedure: "Sow directly, irrigate lightly, harvest as needed."
    },
    {
      name: "Mustard Seeds",
      image: mustard,
      soil: "Loamy soil",
      time: "90-120 days",
      procedure: "Sow in cool season, irrigate lightly, harvest pods."
    },
    {
      name: "Saffron",
      image: saffron,
      soil: "Well-drained sandy loam",
      time: "6-8 weeks flowering",
      procedure: "Plant corms in autumn, harvest stigmas carefully."
    }
  ],

  herbs: [
    {
      name: "Tulsi (Holy Basil)",
      image: tulsi,
      soil: "Loamy soil",
      time: "60-75 days",
      procedure: "Sow seeds, water moderately, harvest leaves."
    },
    {
      name: "Aloe Vera",
      image: alovera,
      soil: "Sandy loam",
      time: "8-10 months",
      procedure: "Plant suckers, minimal water, harvest leaves."
    },
    {
      name: "Mint",
      image: mint,
      soil: "Moist loamy soil",
      time: "90 days",
      procedure: "Plant cuttings, water regularly, harvest leaves."
    },
    {
      name: "Lemongrass",
      image: lemongrass,
      soil: "Sandy loam",
      time: "4-6 months",
      procedure: "Plant slips, water regularly, harvest leaves."
    },
    {
      name: "Ashwagandha",
      image: aswagandha,
      soil: "Sandy loam",
      time: "150-180 days",
      procedure: "Sow seeds, minimal irrigation, harvest roots."
    },
    {
      name: "Brahmi",
      image: brahmi,
      soil: "Moist soil",
      time: "90-120 days",
      procedure: "Plant cuttings, keep moist, harvest leaves."
    },
    {
      name: "Neem",
      image: neem,
      soil: "All soil types",
      time: "1-2 years",
      procedure: "Plant seeds or saplings, minimal care, harvest leaves and seeds."
    },
    {
      name: "Stevia",
      image: stevia,
      soil: "Well-drained loam",
      time: "120 days",
      procedure: "Plant cuttings, water regularly, harvest leaves."
    },
    {
      name: "Ginseng",
      image: ginseng,
      soil: "Loamy soil",
      time: "4-6 years",
      procedure: "Plant roots, water moderately, harvest mature roots."
    },
    {
      name: "Curry Leaves",
      image: curryleaves,
      soil: "Sandy loam",
      time: "6-12 months",
      procedure: "Plant saplings, water moderately, harvest leaves."
    }
  ]
};

const Products = () => {
  const [search, setSearch] = useState("");
  return (
    <div className="products-page">
      <h1>Agricultural Products</h1>
       <div className="search-container">
        <input
          type="text"
          placeholder="Search by product name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
      </div>

      {Object.entries(productsData).map(([category, items]) => {
        const filteredItems = items.filter((item) =>
          item.name.toLowerCase().includes(search.toLowerCase())
        );

        if (filteredItems.length === 0) return null;

        return (
          <div key={category} className="category-section">
            <h2>{category.charAt(0).toUpperCase() + category.slice(1)}</h2>
            <div className="products-grid">
              {filteredItems.map((item, index) => (
                <div key={index} className="product-card">
                  <img src={item.image} alt={item.name} />
                  <h3>{item.name}</h3>
                  <p><strong>Soil:</strong> {item.soil}</p>
                  <p><strong>Crop Time:</strong> {item.time}</p>
                  <p><strong>Procedure:</strong> {item.procedure}</p>
                </div>
              ))}
            </div>
          </div>
        );
      })}
{/* 
      {Object.entries(productsData).map(([category, items]) => (
        <div key={category} className="category-section">
          <h2>{category.charAt(0).toUpperCase() + category.slice(1)}</h2>
          <div className="products-grid">
            {items.map((item, index) => (
              <div key={index} className="product-card">
                <img src={item.image} alt={item.name} />
                <h3>{item.name}</h3>
                <p><strong>Soil:</strong> {item.soil}</p>
                <p><strong>Crop Time:</strong> {item.time}</p>
                <p><strong>Procedure:</strong> {item.procedure}</p>
              </div>
            ))}
          </div>
        </div>
      ))} */}
    </div>
  );
};

export default Products;
