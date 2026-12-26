var all_park = {
    "type": "FeatureCollection",
    "features": [
        // from databricks

        {
        "type": "Feature",
        "geometry": {
            "type": "Point",
            "coordinates": [
            -85.644287109375,
            37.611629486084
            ]
        },
        "properties": {
            "popupContent": "Abraham Lincoln Birthplace National Historical Park<br>",
            "parkcode": "ABLI",
            "parkname": "Abraham Lincoln Birthplace National Historical Park",

        }
        },

                {
            "type": "Feature",
            "geometry": {
                "type": "Point",
                "coordinates": [
                -77.0259628295898,
                38.9165496826172
                ]
            },
            "properties": {
                "popupContent": "African American Civil War Memorial<br>",
                "parkcode": "AFAM",
                "parkname": "African American Civil War Memorial"
            }
            },
        {
            "type": "Feature",
            "geometry": {
                "type": "Point",
                "coordinates": [
                -156.081705,
                59.002976
                ]
            },
            "properties": {
                "popupContent": "Alagnak Wild River<br>",
                "parkcode": "ALAG",
                "parkname": "Alagnak Wild River"
            }
            },
        {
            "type": "Feature",
            "geometry": {
                "type": "Point",
                "coordinates": [
                -156.025497436523,
                19.6788291931152
                ]
            },
            "properties": {
                "parkcode": "ALKA",
                "popupContent": "Ala Kahakai National Historic Trail"
            }
         },

        		]
}  


var park = {
    "type": "FeatureCollection",
    "features": [


        ////////////
      {
            "geometry": {
                "type": "Point",
                "coordinates": [
				 -122.580700, 37.897274
                ]
            },
            "type": "Feature",
			    "properties": {
                "popupContent":  "<font size='4'>Muir Woods</font size><br>"+ MUWO_map_link + MUWO_catalog + MUWO_Muir + MUWO_image + MUWO_link,
                "show_on_map": true
            },
            "id": 1
        },
        {
            "geometry": {
                "type": "Point",
                "coordinates": [
					 -71.312702, 42.644548
                ]
            },
            "type": "Feature",
            "properties": {
			"popupContent": "Lowell"+ LOWE_brochure_link + LOWE_catalog_link + LOWE_habs_1 + LOWE_habs_2 + LOWE_habs_3+ LOWE_habs_4},

            "id": 2
        },

        {
            "geometry": {
                "type": "Point",
                "coordinates": [
					 -88.322072, 35.151511
                ]
            },
            "type": "Feature",
            "properties": {
				"popupContent": "Shiloh National Battlefield Brochure<br><a href='https://crosssearch.nps.gov/brochures/parks/shiloh'>Shiloh visitor brochure</a><br>" + SHIL_catalog + SHIL_gmp + SHIL_bierce + SHIL_grant},	
            "id": 3
        },
	
   
   {
            "geometry": {
                "type": "Point",
                "coordinates": [
					-77.22599, 39.81169, 
                ]
            },
            "type": "Feature",
            "properties": {
               "popupContent": "Gettysburg National Battlefield<br><a href='https://library.nps.gov/brochures/parks/gettysburg'>Park brochure, 1983</a><br><a href='https://eosfcweb01.eosfc-intl.net/N94044/OPAC/Search/SimpleSearch.aspx?txtSearch=Gettysburg+Military+Park+GETT&selectUsing=2.0&rows=20>'>Library catalog search</a>"},
            "id": 4
        },
        {
            "geometry": {
                "type": "Point",
                "coordinates": [
					-87.847979, 36.485720 
                ]
            },
            "type": "Feature",
            "properties": {
				"popupContent": "Fort Donelson National Battlefield<br><a href='https://crosssearch.nps.gov/brochures/parks/ftdonelson'>Park brochure</a><br><a href='https://eosfcweb01.eosfc-intl.net/N94044/OPAC/Search/SimpleSearch.aspx?txtSearch=Fort+Donelson+Military+Park+FODO&selectUsing=2.0&rows=20>'>Library catalog search</a>"},
            "id": 5
        },
        {
            "geometry": {
                "type": "Point",
                "coordinates": [	
					-105.560417, 40.366502
                ]
            },
            "type": "Feature",
            "properties": {

             "popupContent": ROMO_map+ROMO_catalog_link+ROMO_gmp+ROMO_usgs
            },
            "id": 6
        },
        {
            "geometry": {
                "type": "Point",
                "coordinates": [
					-103.249574, 29.250897
                ]
            },
            "type": "Feature",
            "properties": {
                "popupContent": BIBE_map_link+BIBE_catalog_link+BIBE_gmp+BIBE_usgs + BIBE_history_book
            },
            "id": 7
        },

        {
            "geometry": {
                "type": "Point",
                "coordinates": [
				 -121.812736, 46.749694
                ]
            },
            "type": "Feature",
			    "properties": {
                "popupContent": MORA_brochure + MORA_catalog + MORA_gmp + MORA_Muir + MORA_steep_trails
            },
            "id": 8
        },
       {
            "geometry": {
                "type": "Point",
                "coordinates": [
				 -112.140447, 36.056233
                ]
            },
            "type": "Feature",
            "properties": {               
                "popupContent": GRCA_brochure + GRCA_catalog + GRCA_gmp + GRCA_usgs
            },
            "id": 9
        },
        {
           "geometry": {
                "type": "Point",
                "coordinates": [
				 -119.588275, 37.749089
                ]
            },
            "type": "Feature",
            "properties": {
				//"popupContent": "Yosemite<br><a href='https://www.nps.gov/yose/planyourvisit/maps.htm'>Park brochure</a><br><a href='https://eosfcweb01.eosfc-intl.net/N94044/OPAC/Search/SimpleSearch.aspx?txtSearch=Yosemite+Park+YOSE&selectUsing=2.0&rows=20>'>Library catalog search</a>"
                "popupContent":  "Yosemite National Park<br>" + YOSE_map+YOSE_catalog+YOSE_gmp+YELL_usgs+YOSE_Muir
            },
            "id": 10
        },
      {
           "geometry": {
                "type": "Point",
                "coordinates": [
				 -68.270232, 44.345417
                ]
            },
            "type": "Feature",
            "properties": {
				"popupContent":  "Acadia National Park<br>" + ACAD_map+ACAD_brochure+ACAD_catalog+ACAD_gmp+ACAD_usgs
            },
            "id": 11
        },
      {
           "geometry": {
                "type": "Point",
                "coordinates": [
				 -110.532396, 36.682317
                ]
            },
            "type": "Feature",
            "properties": {
				"popupContent":  "Navajo National Monument<br>" + NAVA_map+NAVA_catalog+NAVA_gmp+NAVA_habs_1
            },
            "id": 12
        },
         {
           "geometry": {
                "type": "Point",
                "coordinates": [
				 -90.1701812744141, 29.8020095825195
                ]
            },
            "type": "Feature",
            "properties": {
				"popupContent":  "Jean Lafitte National Historical Park and Preserve<br>" + JELA_map+JELA_catalog+JELA_gmp
            },
            "id": 12
        },
         {
           "geometry": {
                "type": "Point",
                "coordinates": [
				 -135.31596, 57.04888
                ]
            },
            "type": "Feature",
            "properties": {
				"popupContent":  "Sitka National Historical Park<br>" + SITK_map+SITK_catalog+SITK_gmp
            },
            "id": 13
        },

        {
           "geometry": {
                "type": "Point",
                "coordinates": [
				 -109.883102416992, 38.2717704772949	
                ]
            },
            "type": "Feature",
            "properties": {
				"popupContent":  "Canyonlands National Historical Park<br>" + CANY_map+CANY_catalog+CANY_gmp+CANY_gmp_etic
            },
            "id": 14
        },

        {
           "geometry": {
                "type": "Point",
                "coordinates": [
				 -107.958702087402, 36.0527992248535
                ]
            },
            "type": "Feature",
            "properties": {
				"popupContent":  "Chaco Culture National Historical Park<br>" + CHCU_map + CHCU_catalog + CHCU_gmp   
            },
            "id": 15
        },

        {
           "geometry": {
                "type": "Point",
                "coordinates": [
				 -118.537902832031, 36.7172584533691
                ]
            },
            "type": "Feature",
            "properties": {
				"popupContent":  "Sequoia and Kings Canyon National Parks<br>" + SEKI_map + SEKI_catalog + SEKI_gmp + SEKI_guide
            },
            "id": 16
        },

        {
           "geometry": {
                "type": "Point",
                "coordinates": [
				 	-75.1469268798828, 39.945369720459
                ]
            },
            "type": "Feature",
            "properties": {
				"popupContent":  "Independence National Historical Park<br>" + INDE_map + INDE_catalog + INDE_gmp
            },
            "id": 17
        },
        {
           "geometry": {
                "type": "Point",
                "coordinates": [
				 	-119.649200439453, 44.5381088256836
                ]
            },
            "type": "Feature",
            "properties": {
				"popupContent":  "John Day Fossil Beds National Monument<br>" + JODA_map + JODA_catalog + JODA_gmp
            },
            "id": 18
        },

        {
           "geometry": {
                "type": "Point",
                "coordinates": [
				 	-80.2182998657227, 25.4696102142334
                ]
            },
            "type": "Feature",
            "properties": {
				"popupContent":  "Biscayne National Park<br>" + BISC_map + BISC_catalog + BISC_gmp 
            },
            "id": 19
        },
        {
           "geometry": {
                "type": "Point",
                "coordinates": [
				 	-123.432299, 48.103187 
                ]
            },
            "type": "Feature",
            "properties": {
				"popupContent":  "Olympic National Park<br>" + OLYM_map + OLYM_catalog + OLYM_gmp + OLYM_usgs
            },
            "id": 20
        },
    
        {
           "geometry": {
                "type": "Point",
                "coordinates": [
				 	-113.858703613281, 48.7467994689941	
                ]
            },
            "type": "Feature",
            "properties": {
				"popupContent":  "Glacier National Park<br>" + GLAC_map + GLAC_catalog + GLAC_gmp + GLAC_usgs
            },
            "id": 21
        },

        {
           "geometry": {
                "type": "Point",
                "coordinates": [
				 	-92.9181137084961, 35.9686393737793	
                ]
            },
            "type": "Feature",
            "properties": {
				"popupContent":  "Buffalo National River<br>" + BUFF_map + BUFF_catalog + BUFF_trail  + BUFF_usgs
            },
            "id": 22
        },

        {
           "geometry": {
                "type": "Point",
                "coordinates": [
				 	-72.9943466186523, 40.6918296813965
                ]
            },
            "type": "Feature",
            "properties": {
				"popupContent":  "Fire Island National Seashore<br>" + FIIS_map + FIIS_catalog + FIIS_gmp + FIIS_usgs
            },
            "id": 23
        },

        {
           "geometry": {
                "type": "Point",
                "coordinates": [
				 	-110.685600280762, 43.8258895874023	
                ]
            },
            "type": "Feature",
            "properties": {
				"popupContent": "Grand Teton National Park<br>" + GRTE_map + GRTE_catalog + GRTE_gmp + GRTE_usgs
            },
            "id": 24
        },

        // OZAR	Ozark National Scenic Riverways	37.2426986694336	-91.3555526733398
        {
           "geometry": {
                "type": "Point",
                "coordinates": [
				 	-91.3555526733398, 37.2426986694336
                ]
            },
            "type": "Feature",
            "properties": {
				"popupContent": "Ozark National Scenic Riverways<br>" + OZAR_map + OZAR_catalog+ OZAR_gmp + OZAR_usgs
            },
            "id": 25
        },

// TUMA	Tumacacori National Historical Park	31.5621604919434	-111.04759979248
        {
           "geometry": {
                "type": "Point",
                "coordinates": [
				 	-111.04759979248, 31.5621604919434
                ]
            },
            "type": "Feature",
            "properties": {
				"popupContent": "Tumacacori National Historical Park<br>" + TUMA_map + TUMA_catalog + TUMA_gmp
            },
            "id": 26
        }, 

        {
           "geometry": {
                "type": "Point",
                "coordinates": [
				 	-82.8665466308594, 24.6543807983398	
                ]
            },
            "type": "Feature",
            "properties": {
				"popupContent": "Dry Tortugas National Park<br>" + DRTO_map + DRTO_catalog// + TUMA_catalog + TUMA_gmp
            },
            "id": 27
        }, 

        // DENA	Denali National Park and Preserve	63.3182792663574	-150.602905273438

        {
           "geometry": {
                "type": "Point",
                "coordinates": [
				 	-150.602905273438, 63.3182792663574	
                ]
            },
            "type": "Feature",
            "properties": {
				"popupContent": "Denali National Park and Preserve<br>" + DENA_map + DENA_catalog + DENA_gmp + DENA_usgs
            },
            "id": 28
        }, 

        //HAGR	Hamilton Grange National Memorial	40.8213386535645	-73.9471664428711


        {
           "geometry": {
                "type": "Point",
                "coordinates": [
				 	-73.9471664428711, 40.8213386535645	
                ]
            },
            "type": "Feature",
            "properties": {
				"popupContent": "Hamilton Grange National Memorial<br>" + HAGR_map + HAGR_catalog + HAGR_gmp
            },
            "id": 29
        }, 

        //LAKE	Lake Mead National Recreation Area	36.2438583374023	-114.379402160645
        {
           "geometry": {
                "type": "Point",
                "coordinates": [
				 	-114.379402160645, 36.2438583374023
                ]
            },
            "type": "Feature",
            "properties": {
				"popupContent": "Lake Mead National Recreation Area<br>" + LAKE_map + LAKE_catalog + LAKE_gmp + LAKE_usgs
            },
            "id": 30
        }, 

        {
           "geometry": {
                "type": "Point",
                "coordinates": [
				 	 -83.528190612793, 35.5715599060059	
                ]
            },
            "type": "Feature",
            "properties": {
				"popupContent": "Great Smoky Mountains National Park<br>" + GRSM_map + GRSM_catalog + GRSM_gmp + GRSM_usgs
            },
            "id": 31
        }, 

        
        {
           "geometry": {
                "type": "Point",
                "coordinates": [
				 	 -78.5008163452148, 38.3517684936523  
                ]
            },
            "type": "Feature",
            "properties": {
				"popupContent": "Shenandoah National Park<br>" + SHEN_map + SHEN_catalog + SHEN_gmp + SHEN_usgs // + SHEN_usgs
            },
            "id": 32
        }, 

        {
           "geometry": {
                "type": "Point",
                "coordinates": [
				 	 -118.15299987793, 36.7269897460938
                ]
            },
            "type": "Feature",
            "properties": {
				"popupContent": "Manzanar National Historic Site<br>" + MANZ_map + MANZ_catalog + MANZ_gmp
            },
            "id": 33
        }, 


        {
           "geometry": {
                "type": "Point",
                "coordinates": [
				 	 -156.031295776367, 19.6782093048096	
                ]
            },
            "type": "Feature",
            "properties": {
				"popupContent": "Kaloko-Honokohau National Historical Park<br>" + KAHO_map + KAHO_catalog + KAHO_gmp + KAHO_usgs
            },
            "id": 34
        }, 

        // LACL	Lake Clark National Park and Preserve	60.5803718566895	-153.261901855469
        {
           "geometry": {
                "type": "Point",
                "coordinates": [
				 	 -153.261901855469, 60.5803718566895	
                ]
            },
            "type": "Feature",
            "properties": {
				"popupContent": "Lake Clark National Park and Preserve<br>" + LACL_map + LACL_catalog + LACL_gmp  + LACL_usgs
            },
            "id": 35
        }, 
        
        // SACR	Saint Croix Island International Historic Site	45.128791809082	-67.1335067749023
        {
           "geometry": {
                "type": "Point",
                "coordinates": [
				 	 -67.1335067749023, 45.128791809082	
                ]
            },
            "type": "Feature",
            "properties": {
				"popupContent": "Saint Croix Island International Historic Site<br>"+ SACR_map + SACR_catalog + SACR_gmp + SACR_usgs
            },
            "id": 35
        }, 

        // HAVO	Hawaii Volcanoes National Park	19.2349796295166	-155.407302856445
        {
           "geometry": {
                "type": "Point",
                "coordinates": [
				 	 -155.407302856445, 19.2349796295166
                ]
            },
            "type": "Feature",
            "properties": {
				"popupContent": "Hawaii Volcanoes National Park<br>" + HAVO_map + HAVO_catalog + HAVO_gmp+ HAVO_gmp_abr + HAVO_usgs
            },
            "id": 36
        }, 

        //VOYA	Voyageurs National Park	48.48828125	-92.8048095703125
        {
           "geometry": {
                "type": "Point",
                "coordinates": [
				 	 -92.8048095703125, 48.48828125	
                ]
            },
            "type": "Feature",
            "properties": {
				"popupContent": "Voyageurs National Park<br>" + VOYA_map + VOYA_catalog + VOYA_gmp // + VOYA_usgs
            },
            "id": 37
        }, 

        // https://www.nps.gov/foth/planyourvisit/maps.htm
        // Ford's Theatre National Historic Site
        // 38.896656, -77.025651
       {
           "geometry": {
                "type": "Point",
                "coordinates": [
				 	 -77.025651, 38.896656	
                ]
            },
            "type": "Feature",
            "properties": {
				"popupContent": "Ford's Theatre National Historic Site<br>" + FOTH_map + FOTH_catalog //+ VOYA_gmp // + VOYA_usgs
            },
            "id": 38
        }, 

        {
           "geometry": {
                "type": "Point",
                "coordinates": [
				 	 -112.7427004, 46.4188235	
                ]
            },
            "type": "Feature",
            "properties": {
				"popupContent": "Grant-Kohrs National Historic Site<br>" + GRKO_map + GRKO_catalog + GRKO_gmp // + VOYA_usgs
            },
            "id": 39
        }, 

    //WORI	Women's Rights National Historical Park	42.9026985168457	-76.8444137573242
        {
           "geometry": {
                "type": "Point",
                "coordinates": [
				 	 -76.801389, 42.910833
                ]
            },
            "type": "Feature",
            "properties": {
				"popupContent": "Women's Rights National Historical Park<br>" + WORI_map + WORI_catalog + WORI_gmp 
            },
            "id": 40
        }, 

        // SAMO	Santa Monica Mountains National Recreation Area	34.0802993774414	-118.72029876709
        {
           "geometry": {
                "type": "Point",
                "coordinates": [
				 	 -118.72029876709, 34.0802993774414
                ]
            },
            "type": "Feature",
            "properties": {
				"popupContent": "Santa Monica Mountains National Recreation Area<br>" + SAMO_map + SAMO_catalog + SAMO_gmp 
            },
            "id": 41
        }, 

  // from databricks
        {

         "geometry": {
                "type": "Point",
                "coordinates": [
                -85.644287109375, 37.611629486084
                ]
            },
            "type": "Feature",
            "properties": {
                "popupContent": "Abraham Lincoln Birthplace National Historical Park<br>", 
                "parkcode": "ABLI",
                "parkname": "Abraham Lincoln Birthplace National Historical Park"
            }
            },
/////        

///  set from NPGallery:
{"features": [{"geometry": {"coordinates": [-77.735977, 39.462379], "type": "Point"}, "properties": {"park": "Antietam National Battlefield (ANTI)", "popupContent": ANTI_brochure + ANTI_catalog + ANTI_gmp + ANTI_nara}, "type": "Feature"}], "type": "FeatureCollection"},
{"features": [{"geometry": {"coordinates": [-78.80275, 37.382679], "type": "Point"}, "properties": {"park": "Appomattox Court House National Historical Park (APCO)", "popupContent": "Appomattox Court House National Historical Park<br><a href='http://npgallery.nps.gov/AssetDetail/05ce4edf-ad9a-4a78-af03-782ea5b227c9'>Park brochure, 2025</a><br><a href='https://eosfcweb01.eosfc-intl.net/N94044/OPAC/Search/SimpleSearch.aspx?txtSearch=Appomattox+Court+House+Historical+Park+APCO&selectUsing=2.0&rows=20>'>Library catalog search</a>"}, "type": "Feature"}], "type": "FeatureCollection"},

{"features": [{"geometry": {"coordinates": [-122.423599, 37.808571], "type": "Point"}, "properties": {"park": "San Francisco Maritime National Historical Park (SAFR)", "popupContent": "San Francisco Maritime National Historical Park<br><a href='http://npgallery.nps.gov/AssetDetail/844c58da-2755-4fbb-98cd-e1dab5a8e39e'>Park brochure, 2023</a><br>"+ SAFR_map + SAFR_catalog + SAFR_gmp}, "type": "Feature"}], "type": "FeatureCollection"},

{"features": [{"geometry": {"coordinates": [-156.082199, 59.003071], "type": "Point"}, "properties": {"park": "Alagnak Wild River (ALAG)", "popupContent": "Alagnak Wild River <br><a href='http://npgallery.nps.gov/AssetDetail/af547cc0-c140-484f-9dab-5e25713b763d'>Park brochure,2025</a><br><a href='https://eosfcweb01.eosfc-intl.net/N94044/OPAC/Search/SimpleSearch.aspx?txtSearch=Alagnak+Wild+River+ALAG&selectUsing=2.0&rows=20>'>Library catalog search</a>"}, "type": "Feature"}], "type": "FeatureCollection"},
{"features": [{"geometry": {"coordinates": [-113.651199, 45.646992], "type": "Point"}, "properties": {"park": "Big Hole National Battlefield (BIHO)", "popupContent": "Big Hole National Battlefield <br><a href='http://npgallery.nps.gov/AssetDetail/b9c72725-4ad0-4266-a7f9-fbd63f85614b'>Park brochure, 2025</a><br><a href='https://eosfcweb01.eosfc-intl.net/N94044/OPAC/Search/SimpleSearch.aspx?txtSearch=Big+Hole+Battlefield+BIHO&selectUsing=2.0&rows=20>'>Library catalog search</a>"}, "type": "Feature"}], "type": "FeatureCollection"},
{"features": [{"geometry": {"coordinates": [-78.314217, 38.993721], "type": "Point"}, "properties": {"park": "Cedar Creek and Belle Grove National Historical Park (CEBE)", "popupContent": "Cedar Creek & Belle Grove National Historical Park <br><a href='http://npgallery.nps.gov/AssetDetail/950cd186-f1ba-4c66-94c8-eaeae9b00446'>Park brochure, 2025</a><br>" + CEBE_catalog + CEBE_gmp}, "type": "Feature"}], "type": "FeatureCollection"},

{"features": [{"geometry": {"coordinates": [-112.844803, 37.633831], "type": "Point"}, "properties": {"park": "Cedar Breaks National Monument (CEBR)", "popupContent": "Cedar Breaks National Monument <br><a href='http://npgallery.nps.gov/AssetDetail/28481be5-15ef-40bc-b4a1-8d7355fd88aa'>Park brochure, 2021</a><br><a href='https://eosfcweb01.eosfc-intl.net/N94044/OPAC/Search/SimpleSearch.aspx?txtSearch=Cedar+Breaks+Monument+CEBR&selectUsing=2.0&rows=20>'>Library catalog search</a>"}, "type": "Feature"}], "type": "FeatureCollection"},
{"features": [{"geometry": {"coordinates": [-84.130638, 32.19788], "type": "Point"}, "properties": {"park": "Andersonville National Historic Site (ANDE)", "popupContent": "Andersonville National Historic Site <br><a href='http://npgallery.nps.gov/AssetDetail/abbb923b-9728-4e48-979f-0eff83181779'>Park brochure, 2025</a><br><a href='https://eosfcweb01.eosfc-intl.net/N94044/OPAC/Search/SimpleSearch.aspx?txtSearch=Andersonville+Historic+Site+ANDE&selectUsing=2.0&rows=20>'>Library catalog search</a>"}, "type": "Feature"}], "type": "FeatureCollection"},
{"features": [{"geometry": {"coordinates": [-76.348373, 34.825039], "type": "Point"}, "properties": {"park": "Cape Lookout National Seashore (CALO)", "popupContent": "Cape Lookout National Seashore <br><a href='http://npgallery.nps.gov/AssetDetail/8226173e-4c11-4e88-95b2-be48a0e9035f'>Park brochure, 2023</a><br><a href='https://eosfcweb01.eosfc-intl.net/N94044/OPAC/Search/SimpleSearch.aspx?txtSearch=Cape+Lookout+Seashore+CALO&selectUsing=2.0&rows=20>'>Library catalog search</a>"}, "type": "Feature"}], "type": "FeatureCollection"},

{"features": [{"geometry": {"coordinates": [-103.744003, 42.421471], "type": "Point"}, "properties": {"park": "Agate Fossil Beds National Monument (AGFO)", "popupContent": "Agate Fossil Beds National Monument <br><a href='http://npgallery.nps.gov/AssetDetail/5e5dc81f-62fe-4d00-b7d3-824158870496'>Park brochure, 2025</a><br>"+ AGFO_catalog + AGFO_admin + AGFO_statement + AGFO_handbook}, "type": "Feature"}], "type": "FeatureCollection"},

{"features": [{"geometry": {"coordinates": [-85.68013, 32.45546], "type": "Point"}, "properties": {"park": "Tuskegee Airmen National Historic Site (TUAI)", "popupContent": "Maps from park brochure.  - Tuskegee Airmen National Historic Site<br><a href='http://npgallery.nps.gov/AssetDetail/87de543f-c8f2-453f-8bee-c2e10fa7a337'>Park brochure, 2018</a><br><a href='https://eosfcweb01.eosfc-intl.net/N94044/OPAC/Search/SimpleSearch.aspx?txtSearch=Tuskegee+Airmen+Historic+Site+TUAI&selectUsing=2.0&rows=20>'>Library catalog search</a>"}, "type": "Feature"}], "type": "FeatureCollection"},
{"features": [{"geometry": {"coordinates": [-84.266762, 33.972408], "type": "Point"}, "properties": {"park": "Chattahoochee River National Recreation Area (CHAT)", "popupContent": "Chattahoochee River National Recreation Area <br><a href='http://npgallery.nps.gov/AssetDetail/15ab77e2-83cc-44e1-b463-705f5cffb19e'>Park brochure, 2025</a><br><a href='https://eosfcweb01.eosfc-intl.net/N94044/OPAC/Search/SimpleSearch.aspx?txtSearch=Chattahoochee+River+Recreation+Area+CHAT&selectUsing=2.0&rows=20>'>Library catalog search</a>"}, "type": "Feature"}], "type": "FeatureCollection"},
{"features": [{"geometry": {"coordinates": [-108.0271, 45.28886], "type": "Point"}, "properties": {"park": "Bighorn Canyon National Recreation Area (BICA)", "popupContent": "Bighorn Canyon National Recreation Area <br><a href='http://npgallery.nps.gov/AssetDetail/37d5b3e3-b47e-43e6-8181-1f73d577e529'>Park brochure, 2025</a><br><a href='https://eosfcweb01.eosfc-intl.net/N94044/OPAC/Search/SimpleSearch.aspx?txtSearch=Bighorn+Canyon+Recreation+Area+BICA&selectUsing=2.0&rows=20>'>Library catalog search</a>"}, "type": "Feature"}], "type": "FeatureCollection"},
{"features": [{"geometry": {"coordinates": [-81.312447, 29.8979], "type": "Point"}, "properties": {"park": "Castillo de San Marcos National Monument (CASA)", "popupContent": "Castillo de San Marcos National Monument <br><a href='http://npgallery.nps.gov/AssetDetail/e518cd67-f4cb-432a-b38c-f263be0d7e7e'>Park brochure</a><br><a href='https://eosfcweb01.eosfc-intl.net/N94044/OPAC/Search/SimpleSearch.aspx?txtSearch=Castillo+de+San+Marcos+Monument+CASA&selectUsing=2.0&rows=20>'>Library catalog search</a>"}, "type": "Feature"}], "type": "FeatureCollection"},
{"features": [{"geometry": {"coordinates": [-83.89031, 39.707175], "type": "Point"}, "properties": {"park": "Charles Young Buffalo Soldiers National Monument (CHYO)", "popupContent": "Charles Young Buffalo Soldiers National Monument <br><a href='http://npgallery.nps.gov/AssetDetail/06b02029-3d42-4a08-b9da-0010109f81d0'>Park brochure</a><br><a href='https://eosfcweb01.eosfc-intl.net/N94044/OPAC/Search/SimpleSearch.aspx?txtSearch=Charles+Young+Buffalo+Soldiers+Monument+CHYO&selectUsing=2.0&rows=20>'>Library catalog search</a>"}, "type": "Feature"}], "type": "FeatureCollection"},
{"features": [{"geometry": {"coordinates": [-102.519203, 38.56303], "type": "Point"}, "properties": {"park": "Sand Creek Massacre National Historic Site (SAND)", "popupContent": "Sand Creek Massacre National Historic Site <br><a href='http://npgallery.nps.gov/AssetDetail/a0b557de-878a-46ba-a4fa-3ad55729e7b4'>Park brochure</a><br><a href='https://eosfcweb01.eosfc-intl.net/N94044/OPAC/Search/SimpleSearch.aspx?txtSearch=Sand+Creek+Massacre+Historic+Site+SAND&selectUsing=2.0&rows=20>'>Library catalog search</a>"}, "type": "Feature"}], "type": "FeatureCollection"},
{"features": [{"geometry": {"coordinates": [-165.126602, 66.215149], "type": "Point"}, "properties": {"park": "Bering Land Bridge National Preserve (BELA)", "popupContent": "Bering Land Bridge National Preserve <br><a href='http://npgallery.nps.gov/AssetDetail/151822aa-86cf-4400-b901-6d79fb9fbcc7'>Park brochure</a><br><a href='https://eosfcweb01.eosfc-intl.net/N94044/OPAC/Search/SimpleSearch.aspx?txtSearch=Bering+Land+Bridge+Preserve+BELA&selectUsing=2.0&rows=20>'>Library catalog search</a>"}, "type": "Feature"}], "type": "FeatureCollection"},
{"features": [{"geometry": {"coordinates": [-71.070648, 42.35788], "type": "Point"}, "properties": {"park": "Boston African American National Historic Site (BOAF)", "popupContent": "Boston African American National Historic Site <br><a href='http://npgallery.nps.gov/AssetDetail/ec2162e5-0284-4569-9a51-b354f29341fe'>Park brochure, 2025</a><br><a href='https://eosfcweb01.eosfc-intl.net/N94044/OPAC/Search/SimpleSearch.aspx?txtSearch=Boston+African+American+Historic+Site+BOAF&selectUsing=2.0&rows=20>'>Library catalog search</a>"}, "type": "Feature"}], "type": "FeatureCollection"},
{"features": [{"geometry": {"coordinates": [-83.316430, 35.483356], "type": "Point"}, "properties": {"park": "Trail of Tears National Historic Trail (TRTE)", "popupContent": "Trail of Tears National Historic Trail Maps<br><a href='http://npgallery.nps.gov/AssetDetail/11ec12bc-8bcc-4e1d-a64b-8b5a21036cde'>Park brochure</a><br><a href='https://eosfcweb01.eosfc-intl.net/N94044/OPAC/Search/SimpleSearch.aspx?txtSearch=Trail+of+Tears+Historic+Trail+TRTE&selectUsing=2.0&rows=20>'>Library catalog search</a>"}, "type": "Feature"}], "type": "FeatureCollection"},
{"features": [{"geometry": {"coordinates": [-81.238441, 29.71151], "type": "Point"}, "properties": {"park": "Fort Matanzas National Monument (FOMA)", "popupContent": "Fort Matanzas National Monument Park , 2020<br><a href='http://npgallery.nps.gov/AssetDetail/0b2c17d5-1011-49d7-a1d2-2adfa818c6b8'>Park brochure</a><br><a href='https://eosfcweb01.eosfc-intl.net/N94044/OPAC/Search/SimpleSearch.aspx?txtSearch=Fort+Matanzas+Monument+FOMA&selectUsing=2.0&rows=20>'>Library catalog search</a>"}, "type": "Feature"}], "type": "FeatureCollection"},
{"features": [{"geometry": {"coordinates": [-73.900597, 41.763378], "type": "Point"}, "properties": {"park": "Eleanor Roosevelt National Historic Site", "popupContent": "Eleanor Roosevelt<br><a href='http://npgallery.nps.gov/AssetDetail/1e3c88ad-774c-4d48-a7a1-25882f3fa26f'>Park brochure, 2015</a><br><a href='https://eosfcweb01.eosfc-intl.net/N94044/OPAC/Search/SimpleSearch.aspx?txtSearch=Eleanor+Roosevelt+Historic+Site+ELRO&selectUsing=2.0&rows=20>'>Library catalog search</a>"}, "type": "Feature"}], "type": "FeatureCollection"},
{"features": [{"geometry": {"coordinates": [-73.92672, 41.76804], "type": "Point"}, "properties": {"park": "Home of Franklin D. Roosevelt National Historic Site (HOFR)", "popupContent": "Home of Franklin D. Roosevelt<br><a href='http://npgallery.nps.gov/AssetDetail/3ffd9c0e-6cd4-42f1-97c9-e2a1b918be00'>Park brochure, 2015</a><br><a href='https://eosfcweb01.eosfc-intl.net/N94044/OPAC/Search/SimpleSearch.aspx?txtSearch=Home+of+Franklin+D.+Roosevelt+Historic+Site+HOFR&selectUsing=2.0&rows=20>'>Library catalog search</a>"}, "type": "Feature"}], "type": "FeatureCollection"},
{"features": [{"geometry": {"coordinates": [-73.941803, 41.795349], "type": "Point"}, "properties": {"park": "Vanderbilt Mansion National Historic Site (VAMA)", "popupContent": "Vanderbilt Mansion<br><a href='http://npgallery.nps.gov/AssetDetail/86ba2e4b-e91f-4b7a-9cb7-bd2022863d56'>Park brochure, 2015</a><br><a href='https://eosfcweb01.eosfc-intl.net/N94044/OPAC/Search/SimpleSearch.aspx?txtSearch=Vanderbilt+Mansion+Historic+Site+VAMA&selectUsing=2.0&rows=20>'>Library catalog search</a>"}, "type": "Feature"}], "type": "FeatureCollection"},
{"features": [{"geometry": {"coordinates": [-110.490097, 44.581299], "type": "Point"}, "properties": {"park": "Yellowstone ", "popupContent": "Yellowstone<br><a href='http://npgallery.nps.gov/AssetDetail/40ed83db-1d88-4df1-bfd8-97c7fbc72dac'>Park brochure, 1957"+ YELL_catalog + YELL_usgs}, "type": "Feature"}], "type": "FeatureCollection"},
{"features": [{"geometry": {"coordinates": [-80.953499, 25.27177], "type": "Point"}, "properties": {"park": "Everglades ", "popupContent": "Everglades National Park <br><a href='http://npgallery.nps.gov/AssetDetail/d7b13cdc-84d7-4e12-b557-2cd5a04e4bb7'>Park brochure, 2025</a><br>"+ EVER_catalog + EVER_gmp + EVER_usgs}, "type": "Feature"}], "type": "FeatureCollection"},
{"features": [{"geometry": {"coordinates": [-77.237923, 39.799308], "type": "Point"}, "properties": {"park": "Gettysburg National Military Park", "popupContent": "Gettysburg National Military Park<br>"+ GETT_brochure_1 + GETT_brochure_2 + GETT_brochure_3 + GETT_brochure_4 + GETT_catalog}, "type": "Feature"}], "type": "FeatureCollection"},
{"features": [{"geometry": {"coordinates": [-76.634216, 37.28808], "type": "Point"}, "properties": {"park": "Colonial National Historical Park (COLO)", "popupContent": "Colonial NHP<br><a href='http://npgallery.nps.gov/AssetDetail/19f62e9b-155d-451f-6730-de0f61585bda'>Park brochure, 2010</a><br><a href='https://eosfcweb01.eosfc-intl.net/N94044/OPAC/Search/SimpleSearch.aspx?txtSearch=Colonial+Historical+Park+COLO&selectUsing=2.0&rows=20>'>Library catalog search</a>"}, "type": "Feature"}], "type": "FeatureCollection"},
{"features": [{"geometry": {"coordinates": [-76.634216, 37.28809], "type": "Point"}, "properties": {"park": "Old Colonial National Historical Park (COLO)", "popupContent": "Colonial NHP<br><a href='http://npgallery.nps.gov/AssetDetail/19f7817b-155d-451f-6766-e95ebda34453'>Park brochure, 2017</a><br><a href='https://eosfcweb01.eosfc-intl.net/N94044/OPAC/Search/SimpleSearch.aspx?txtSearch=Colonial+Historical+Park+COLO&selectUsing=2.0&rows=20>'>Library catalog search</a>"}, "type": "Feature"}], "type": "FeatureCollection"},
{"features": [{"geometry": {"coordinates": [-73.629013, 42.979092], "type": "Point"}, "properties": {"park": "Saratoga", "popupContent": "Saratoga" + SARA_brochure_link + SARA_catalog_link + SARA_gmp_link}, "type": "Feature"}], "type": "FeatureCollection"},
{"features": [{"geometry": {"coordinates": [-76.634216, 37.28809], "type": "Point"}, "properties": {"park": "Colonial National Historical Park (COLO)", "popupContent": "Colonial National Historical Park <br><a href='http://npgallery.nps.gov/AssetDetail/3ed70256-0912-49b9-a197-b79bd2f89fdf'>Park brochure, 2025</a><br><a href='https://eosfcweb01.eosfc-intl.net/N94044/OPAC/Search/SimpleSearch.aspx?txtSearch=Colonial+Historical+Park+COLO&selectUsing=2.0&rows=20>'>Library catalog search</a>"}, "type": "Feature"}], "type": "FeatureCollection"},

{"features": [{"geometry": {"coordinates": [-121.350502, 48.827888], "type": "Point"}, "properties": {"park": "North Cascades ", "popupContent": "North Cascades National Park <br><a href='http://npgallery.nps.gov/AssetDetail/b64d14ff-4844-4b21-b6e0-624579580f8b'>Park brochure</a><br><a href='https://eosfcweb01.eosfc-intl.net/N94044/OPAC/Search/SimpleSearch.aspx?txtSearch=North+Cascades+Park+NOCA&selectUsing=2.0&rows=20>'>Library catalog search</a><br>" + NOCA_usgs}, "type": "Feature"}], "type": "FeatureCollection"},


{"features": [{"geometry": {"coordinates": [-75.444633, 40.0989], "type": "Point"}, "properties": {"park": "Valley Forge National Historical Park (VAFO)", "popupContent": "Valley Forge National Historical Park <br><a href='http://npgallery.nps.gov/AssetDetail/62e60a60-25ba-4af1-87fa-68964cd105c5'>Park brochure</a><br><a href='https://eosfcweb01.eosfc-intl.net/N94044/OPAC/Search/SimpleSearch.aspx?txtSearch=Valley+Forge+Historical+Park+VAFO&selectUsing=2.0&rows=20>'>Library catalog search</a>"}, "type": "Feature"}], "type": "FeatureCollection"},
{"features": [{"geometry": {"coordinates": [-108.689301, 38.9935], "type": "Point"}, "properties": {"park": "Colorado National Monument (COLM)", "popupContent": "Colorado National Monument <br><a href='http://npgallery.nps.gov/AssetDetail/2d25c990-89df-40f9-8f9d-f476ad52a4b5'>Park brochure</a><br><a href='https://eosfcweb01.eosfc-intl.net/N94044/OPAC/Search/SimpleSearch.aspx?txtSearch=Colorado+Monument+COLM&selectUsing=2.0&rows=20>'>Library catalog search</a>"}, "type": "Feature"}], "type": "FeatureCollection"},
{"features": [{"geometry": {"coordinates": [-84.063759, 39.804588], "type": "Point"}, "properties": {"park": "Dayton Aviation Heritage National Historical Park (DAAV)", "popupContent": "Dayton Aviation Heritage National Historical Park <br><a href='http://npgallery.nps.gov/AssetDetail/60365203-e6e5-4b1c-b772-89f196963c92'>Park brochure</a><br><a href='https://eosfcweb01.eosfc-intl.net/N94044/OPAC/Search/SimpleSearch.aspx?txtSearch=Dayton+Aviation+Heritage+Historical+Park+DAAV&selectUsing=2.0&rows=20>'>Library catalog search</a>"}, "type": "Feature"}], "type": "FeatureCollection"},
{"features": [{"geometry": {"coordinates": [-77.944839, 39.599651], "type": "Point"}, "properties": {"park": "Chesapeake and Ohio Canal National Historical Park (CHOH)", "popupContent": "Chesapeake & Ohio Canal National Historical Park <br><a href='http://npgallery.nps.gov/AssetDetail/823cf250-a1d7-4a4f-9633-0761da2c6f70'>Park brochure</a><br><a href='https://eosfcweb01.eosfc-intl.net/N94044/OPAC/Search/SimpleSearch.aspx?txtSearch=Chesapeake+and+Ohio+Canal+Historical+Park+CHOH&selectUsing=2.0&rows=20>'>Library catalog search</a>"}, "type": "Feature"}], "type": "FeatureCollection"},
{"features": [{"geometry": {"coordinates": [-107.977501, 34.78484], "type": "Point"}, "properties": {"park": "El Malpais National Monument (ELMA)", "popupContent": "El Malpais National Monument <br><a href='http://npgallery.nps.gov/AssetDetail/dde83d2d-cc02-45b8-afb4-6452510ea55f'>Park brochure</a><br><a href='https://eosfcweb01.eosfc-intl.net/N94044/OPAC/Search/SimpleSearch.aspx?txtSearch=El+Malpais+Monument+ELMA&selectUsing=2.0&rows=20>'>Library catalog search</a>"}, "type": "Feature"}], "type": "FeatureCollection"},
{"features": [{"geometry": {"coordinates": [-117.139, 36.567551], "type": "Point"}, "properties": {"park": "Death Valley ", "popupContent": "Death Valley National Park <br>" + DEVA_map + DEVA_catalog + DEVA_gmp + DEVA_scotty + DEVA_usgs}, "type": "Feature"}], "type": "FeatureCollection"},

{"features": [{"geometry": {"coordinates": [-91.207771, 43.091461], "type": "Point"}, "properties": {"park": "Effigy Mounds National Monument (EFMO)", "popupContent": "Effigy Mounds National Monument <br>" + EFMO_map + EFMO_catalog + EFMO_gmp}, "type": "Feature"}], "type": "FeatureCollection"},
{"features": [{"geometry": {"coordinates": [-77.267807, 39.794331], "type": "Point"}, "properties": {"park": "Eisenhower National Historic Site (EISE)", "popupContent": "Eisenhower National Historic Site <br><a href='http://npgallery.nps.gov/AssetDetail/ea313284-1ae5-4956-b749-d0defdadf657'>Park brochure</a><br><a href='https://eosfcweb01.eosfc-intl.net/N94044/OPAC/Search/SimpleSearch.aspx?txtSearch=Eisenhower+Historic+Site+EISE&selectUsing=2.0&rows=20>'>Library catalog search</a>"}, "type": "Feature"}], "type": "FeatureCollection"},
{"features": [{"geometry": {"coordinates": [-118.4655, 46.042648], "type": "Point"}, "properties": {"park": "Whitman Mission National Historic Site (WHMI)", "popupContent": "Whitman Mission National Historic Site <br><a href='http://npgallery.nps.gov/AssetDetail/b481fa9c-aebe-4ae1-aabb-b729e8d43a39'>Park brochure</a><br><a href='https://eosfcweb01.eosfc-intl.net/N94044/OPAC/Search/SimpleSearch.aspx?txtSearch=Whitman+Mission+Historic+Site+WHMI&selectUsing=2.0&rows=20>'>Library catalog search</a>"}, "type": "Feature"}], "type": "FeatureCollection"},
{"features": [{"geometry": {"coordinates": [-76.307274, 37.004158], "type": "Point"}, "properties": {"park": "Fort Monroe National Monument (FOMR)", "popupContent": "Fort Monroe National Monument <br><a href='http://npgallery.nps.gov/AssetDetail/f273bd0d-1d01-423b-a98b-39dab5615557'>Park brochure</a><br><a href='https://eosfcweb01.eosfc-intl.net/N94044/OPAC/Search/SimpleSearch.aspx?txtSearch=Fort+Monroe+Monument+FOMR&selectUsing=2.0&rows=20>'>Library catalog search</a>"}, "type": "Feature"}], "type": "FeatureCollection"},
{"features": [{"geometry": {"coordinates": [-96.997803, 34.455528], "type": "Point"}, "properties": {"park": "Chickasaw National Recreation Area (CHIC)", "popupContent": "Chickasaw National Recreation Area <br><a href='http://npgallery.nps.gov/AssetDetail/9779f45b-29fc-4f16-a7f9-778c0cc40a39'>Park brochure</a><br><a href='https://eosfcweb01.eosfc-intl.net/N94044/OPAC/Search/SimpleSearch.aspx?txtSearch=Chickasaw+Recreation+Area+CHIC&selectUsing=2.0&rows=20>'>Library catalog search</a>"}, "type": "Feature"}], "type": "FeatureCollection"},
{"features": [{"geometry": {"coordinates": [-113.706299, 42.0653], "type": "Point"}, "properties": {"park": "City of Rocks National Reserve (CIRO)", "popupContent": "City Of Rocks National Reserve <br>" + CIRO_map + CIRO_catalog+CIRO_gmp}, "type": "Feature"}], "type": "FeatureCollection"},
{"features": [{"geometry": {"coordinates": [-107.330597, 38.43959], "type": "Point"}, "properties": {"park": "Curecanti National Recreation Area (CURE)", "popupContent": "Curecanti National Recreation Area <br><a href='http://npgallery.nps.gov/AssetDetail/d8a571ca-e2c9-4f8b-beda-004458476318'>Park brochure</a><br><a href='https://eosfcweb01.eosfc-intl.net/N94044/OPAC/Search/SimpleSearch.aspx?txtSearch=Curecanti+Recreation+Area+CURE&selectUsing=2.0&rows=20>'>Library catalog search</a>"}, "type": "Feature"}], "type": "FeatureCollection"},

{"features": [{"geometry": {"coordinates": [-86.909973, 30.37306], "type": "Point"}, "properties": {"park": "Gulf Islands National Seashore (GUIS)", "popupContent": "Gulf Islands National Seashore <br><a href='http://npgallery.nps.gov/AssetDetail/627c56de-06bc-49d4-bb13-75dadc8a4308'>Park brochure</a><br><a href='https://eosfcweb01.eosfc-intl.net/N94044/OPAC/Search/SimpleSearch.aspx?txtSearch=Gulf+Islands+Seashore+GUIS&selectUsing=2.0&rows=20>'>Library catalog search</a><br>" + GUIS_gmp + GUIS_usgs}, "type": "Feature"}], "type": "FeatureCollection"},
{"features": [{"geometry": {"coordinates": [-71.291618, 42.451611], "type": "Point"}, "properties": {"park": "Minute Man<br>","popupContent": "Minute Man<br>" + MIMA_brochure + MIMA_underground + MIMA_catalog},     "type": "Feature"}], "type": "FeatureCollection"},

// {"features": [{"geometry": {"coordinates": [-101.384003, 47.353001], "type": "Point"}, "properties": {"park": "Knife River Indian Villages National Historic Site (KNRI)", "popupContent": " Map, Archaeology, and Contact Information<br><a href='http://npgallery.nps.gov/AssetDetail/38bd8484-ed35-4a11-adbd-c75dd68e6c18'>Park brochure</a><br><a href='https://eosfcweb01.eosfc-intl.net/N94044/OPAC/Search/SimpleSearch.aspx?txtSearch=Knife+River+Indian+Villages+Historic+Site+KNRI&selectUsing=2.0&rows=20>'>Library catalog search</a>"}, "type": "Feature"}], "type": "FeatureCollection"},

{"features": [{"geometry": {"coordinates": [-75.1499480, 39.949010], "type": "Point"}, "properties": {"park": "National Underground Railroad Network to Freedom Program (UGRR)", "popupContent": "Network to Freedom  Map  - National Underground Railroad Network to Freedom Program<br><a href='http://npgallery.nps.gov/AssetDetail/25a41ab8-49ab-43c7-9e3f-a7bdc02df091'>Park brochure</a><br><a href='https://eosfcweb01.eosfc-intl.net/N94044/OPAC/Search/SimpleSearch.aspx?txtSearch=Underground+Railroad+Network+to+Freedom+Program+UGRR&selectUsing=2.0&rows=20>'>Library catalog search</a>"}, "type": "Feature"}], "type": "FeatureCollection"},

{"features": [{"geometry": {"coordinates": [-101.384003, 47.353001], "type": "Point"}, "properties": {"park": "Knife River Indian Villages National Historic Site (KNRI)", "popupContent": "Knife River Indian Villages<br><a href='http://npgallery.nps.gov/AssetDetail/e8eeee64-a2bc-4537-a52b-4f96b3ad6d0e'>Park brochure, 2020</a><br>" + KNRI_map2 + KNRI_cat + KNRI_gmp}, "type": "Feature"}], "type": "FeatureCollection"},

{"features": [{"geometry": {"coordinates": [-94.530777, 38.901241], "type": "Point"}, "properties": {"park": "Harry S. Truman National Historic Site (HSTR)", "popupContent": "Harry S Truman National Historic Site<br><a href='http://npgallery.nps.gov/AssetDetail/b3a1bad3-578c-4c25-a6db-716d14e1449d'>Park brochure</a><br>" + HSTR_catalog + HSTR_gmp}, "type": "Feature"}], "type": "FeatureCollection"},

// {"features": [{"geometry": {"coordinates": [-101.384003, 47.353001], "type": "Point"}, "properties": {"park": "Knife River Indian Villages National Historic Site (KNRI)", "popupContent": "Knife River Indian Villages National Historic Site<br><a href='http://npgallery.nps.gov/AssetDetail/777c747e-5ade-4be5-af50-7a09b184e0a2'>Park brochure</a><br><a href='https://eosfcweb01.eosfc-intl.net/N94044/OPAC/Search/SimpleSearch.aspx?txtSearch=Knife+River+Indian+Villages+Historic+Site+KNRI&selectUsing=2.0&rows=20>'>Library catalog search</a>"}, "type": "Feature"}], "type": "FeatureCollection"},

{"features": [{"geometry": {"coordinates": [-154.889404, 58.566109], "type": "Point"}, "properties": {"park": "Katmai National Park and Preserve (KATM)", "popupContent": "Katmai National Park and Preserve<br><a href='http://npgallery.nps.gov/AssetDetail/43d3f7f1-1dd8-b71c-0744-4519d26fcc8b'>Park brochure</a><br><a href='https://eosfcweb01.eosfc-intl.net/N94044/OPAC/Search/SimpleSearch.aspx?txtSearch=Katmai+Park+and+Preserve+KATM&selectUsing=2.0&rows=20>'>Library catalog search</a>"}, "type": "Feature"}], "type": "FeatureCollection"},
{"features": [{"geometry": {"coordinates": [-101.961403, 43.877621], "type": "Point"}, "properties": {"park": "Minuteman Missile National Historic Site (MIMI)", "popupContent": "Minuteman Missile National Historic Site<br><a href='http://npgallery.nps.gov/AssetDetail/e544f07d-ad5a-4886-97f3-5a9bd63f7e3c'>Park brochure</a><br><a href='https://eosfcweb01.eosfc-intl.net/N94044/OPAC/Search/SimpleSearch.aspx?txtSearch=Minuteman+Missile+Historic+Site+MIMI&selectUsing=2.0&rows=20>'>Library catalog search</a>"}, "type": "Feature"}], "type": "FeatureCollection"},
{"features": [{"geometry": {"coordinates": [-77.944839, 39.599651], "type": "Point"}, "properties": {"park": "Chesapeake and Ohio Canal National Historical Park (CHOH)", "popupContent": "Chesapeake and Ohio<br><a href='http://npgallery.nps.gov/AssetDetail/6a522f54-9d5b-4438-8a57-0246f16641a9'>Park brochure</a><br><a href='https://eosfcweb01.eosfc-intl.net/N94044/OPAC/Search/SimpleSearch.aspx?txtSearch=Chesapeake+and+Ohio+Canal+Historical+Park+CHOH&selectUsing=2.0&rows=20>'>Library catalog search</a>"}, "type": "Feature"}], "type": "FeatureCollection"},
{"features": [{"geometry": {"coordinates": [-77.944839, 39.599651], "type": "Point"}, "properties": {"park": "Chesapeake and Ohio Canal National Historical Park (CHOH)", "popupContent": "Chesapeake and Ohio<br><a href='http://npgallery.nps.gov/AssetDetail/c2fe559d-7d2f-4423-8f6e-a95e72cdc341'>Park brochure</a><br><a href='https://eosfcweb01.eosfc-intl.net/N94044/OPAC/Search/SimpleSearch.aspx?txtSearch=Chesapeake+and+Ohio+Canal+Historical+Park+CHOH&selectUsing=2.0&rows=20>'>Library catalog search</a>"}, "type": "Feature"}], "type": "FeatureCollection"},
{"features": [{"geometry": {"coordinates": [-121.412102, 40.486179], "type": "Point"}, "properties": {"park": "Lassen Volcanic National Park", "popupContent": "Lassen Voilcanic National Park<br><a href='http://npgallery.nps.gov/AssetDetail/6f96e114-82e3-428a-aadc-b7206cf53c00'>Park brochure</a><br><a href='https://eosfcweb01.eosfc-intl.net/N94044/OPAC/Search/SimpleSearch.aspx?txtSearch=Lassen+Volcanic+Park+LAVO&selectUsing=2.0&rows=20>'>Library catalog search</a>"}, "type": "Feature"}], "type": "FeatureCollection"},
]
};

//{"geometry": {"coordinates": [-131.7725, 55.42], "type": "Point"}, "properties": {"LC id": "LC_HABS_HAER_ak0002", "Library of Congress": "https://www.loc.gov/item/ak0002/", "State: ": "Alaska", "popupContent": "Totem Bight State Historical Park, Totem Bight Community House", "wikipedia": "https://en.wikipedia.org/wiki/Totem_Bight_State_Historical_Park"}, "type": "Feature"}
