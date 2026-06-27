const featuredGalleryProjects = [
    {
        image: "/images/projects/enhanced/11-bathroom-after-marble.jpg",
        badge: "Bathroom Renovation",
        title: "Grey Marble-Look Bathroom",
        description: "Grey marble-look wall tiles, sliding glass shower screen, recessed wall niche and timber vanity with stone benchtop."
    },
    {
        image: "/images/projects/enhanced/ai-539572_0.jpg",
        badge: "Bathroom Renovation",
        title: "Minimalist White Bathroom",
        description: "Clean lines, floating vanity, round mirror and matte black tapware for a simple, modern everyday bathroom."
    },
    {
        image: "/images/projects/enhanced/ai-539576_0.jpg",
        badge: "Kitchen Renovation",
        title: "Charcoal Kitchen with Stone Island",
        description: "Charcoal cabinetry, waterfall stone benchtop, black gooseneck mixer and pendant lighting."
    },
    {
        image: "/images/projects/20260424_001759.jpg",
        badge: "Commercial Fitout",
        title: "Shopfitting — Bar & Hospitality Fitout",
        description: "Commercial bar fitout with custom gold ceiling feature, dark joinery and integrated refrigeration units."
    },
    {
        image: "/images/projects/20260424_001556.jpg",
        badge: "Commercial Fitout",
        title: "Commercial Kitchen Fitout",
        description: "Full stainless steel wall cladding for hygiene and easy clean-down, custom-fabricated benching, welded coving for compliance, ducted exhaust canopy and coordinated rough-ins for plumbing, gas and refrigeration — delivered within our QBCC shopfitting trade scope."
    },
    {
        image: "/images/projects/enhanced/13-meetfresh-shopfit-complete.jpg",
        badge: "Commercial Joinery",
        title: "Commercial Joinery Works",
        description: "Joinery installation and carpentry works for a food and beverage tenancy, delivered as part of the commercial fitout scope."
    },
    {
        image: "/images/projects/enhanced/file_145---ffc13214-607d-4e44-8c7c-9e3370bcc622.jpg",
        badge: "Outdoor Works",
        title: "Poolside Deck & Entertaining Area",
        description: "Outdoor entertaining upgrade with expansive decking, glass balustrades and a clean poolside finish."
    },
    {
        image: "/images/projects/20260427_181613.jpg",
        badge: "Bathroom Renovation",
        title: "Grey Marble Bathroom with Gold Fixtures",
        description: "Full bathroom renovation with large-format grey marble tiles, frameless shower screen and brushed gold tapware."
    },
    {
        image: "/images/projects/20260428_102658.jpg",
        badge: "Bathroom Renovation",
        title: "Ensuite with Marble Feature Wall",
        description: "Dark veined marble feature wall, twin basins, gold-framed oval mirrors and grey marble-look floor tiling."
    },
];

const galleryArchiveFiles = `
file_10---a0eadefa-dab3-4fae-b566-db5791accc5d.jpg
file_103---fd4f34ac-891b-4fb5-b958-ecf2633df6d8.jpg
file_104---3fb69ca7-66e6-49f5-b6a8-e13934e45e74.jpg
file_105---9ff22eee-ab2e-4575-95e1-597e0b6b6e39.jpg
file_11---f9337860-fa13-4eca-8034-8c1313abe740.jpg
file_12---47e24e2a-7cd2-4e3b-9cf7-ca31c22cf493.jpg
file_122---49622613-59e9-4f00-a737-9b3bc4d7a12d.jpg
file_123---b03e447e-a266-43c5-8441-94490733a988.jpg
file_124---420cc257-ec63-48e0-90dd-2adad2238f91.jpg
file_125---e92003d0-26ea-4a6d-b49f-9291dd4c12bb.jpg
file_126---c197e7cc-1511-4a5c-ac1e-350a84486edb.jpg
file_129---500d9f11-1592-4142-a75c-653d1b1e433d.jpg
file_131---18c28ffa-32c1-41dc-9003-efbf839002b2.jpg
file_132---c0395989-2d9a-4f01-b240-6e096ee9c197.jpg
file_133---d1cbde0f-80b5-4320-94c5-3d932ea9669b.jpg
file_134---0f5bd18a-3731-4d4f-ab51-71e4f0748098.jpg
file_135---5b52ffd6-eb59-40ae-8e8d-1dbcc59c2c6d.jpg
file_136---18b7ab3e-f7a9-4558-b76a-c1ffc80d729c.jpg
file_138---d1645c63-debe-480b-a013-adaa6cd6c5f4.jpg
file_139---6577ca12-1761-4583-b0af-09fcd7a53846.jpg
file_14---25fca548-ab22-48ac-bad8-391d0b8542ba.jpg
file_140---4f0aaa78-3efc-4e2f-b032-a043540eb57a.jpg
file_141---1d6bd426-dfe7-4146-9e09-5d88506c00ab.jpg
file_142---fa5942d8-8915-4bc5-9bfe-555398195986.jpg
file_143---a03c9889-3093-40ce-b51f-89e203e391e5.jpg
file_144---e3229921-6839-48ce-9037-53f7d170a3f6.jpg
file_145---ffc13214-607d-4e44-8c7c-9e3370bcc622.jpg
file_146---863a6c01-309c-47ca-b63e-5b251709b384.jpg
file_147---b0412819-9a26-4aa3-8a12-037b22931ee8.jpg
file_148---7f26bd87-667b-4ce4-a4af-9488108c026b.jpg
file_149---a7abab71-9a95-479d-935b-2b93687af49c.jpg
file_15---d3421e4d-e47b-4fcd-bb30-c4abbd564103.jpg
file_152---130f8543-fada-4b39-b960-e2d50b330f67.jpg
file_153---048dd1d2-9954-4b3d-9e08-28ba0e453dc0.jpg
file_154---bc76c859-b3a1-4886-8866-7663060a9a01.jpg
file_155---4100157e-906f-43d7-96fd-293d1c0e4fec.jpg
file_156---7fb873f7-3d8f-4c21-b5d1-50345f8091e8.jpg
file_158---a30be299-5970-4ffd-8ffa-f7cf469555a5.jpg
file_159---6cb001ec-c1db-41d1-a1a9-1cbd417779a3.jpg
file_16---c4ab90b7-78ea-4e8d-a81d-371df6d1bd68.jpg
file_160---a3e5e9af-3b07-434d-8a0d-0d34a02c0ccf.jpg
file_161---56eac4a0-430c-46b4-a059-9399fa158fea.jpg
file_162---4f78a03d-9fdc-4775-a5c5-e22561c8944c.jpg
file_164---ce5910da-3d0e-4930-967f-6a6cc64e092f.jpg
file_165---0d3c966e-7bbc-40be-928c-9b555c14b08f.jpg
file_167---70bdbc92-55d1-45b6-a0fc-70922db75c29.jpg
file_168---955a7e46-5b92-48b9-a7fc-925c6a431252.jpg
file_169---2e127cc4-4998-470e-8886-e91283ec24eb.jpg
file_17---82243ae8-dacc-4479-acf2-e05131c4bcf6.jpg
file_171---6363950e-a80e-4148-8818-9786b7498bf3.jpg
file_18---994dd77b-daf5-4aa4-8be9-cf39a7d6fd89.jpg
file_20---1f5c3225-5491-48e6-aec2-a5308ec2c76c.jpg
file_21---a124f0c8-3f8e-4bf6-9c08-9a7ea6aa5139.jpg
file_22---35b5a769-4bf7-405b-9cd1-8d48b1917c16.jpg
file_24---58a1724d-1167-4558-8120-fa833cfe2038.jpg
file_25---e4fb3f23-2edb-4aaa-9300-a3ce0ca91972.jpg
file_26---33ad510d-bdee-4ad1-9992-fccef8592217.jpg
file_27---1f81ccc3-13e4-4bb8-9afe-a973a3d708c1.jpg
file_29---d7d3b57b-73f4-493a-a52d-9bd4a6712386.jpg
file_31---598ce376-be26-428f-905e-87ab2f5278ca.jpg
file_33---0963eadc-2f7a-4b61-9a03-640cf2335e80.jpg
file_34---0dbc7f71-9839-4d14-b9b2-e85f6b875265.jpg
file_35---1af18f15-4d2a-4d3b-845e-2dcbd4ef546d.jpg
file_78---d5eed037-8d73-45a4-8b6a-92c49116a8eb.jpg
file_79---84386262-acec-42cb-8cea-749fd20a1732.jpg
file_83---74ca58f8-1b13-4079-a5c8-eb7a64ebfa83.jpg
file_84---01db6487-73ca-4aa4-a8b1-5dd7a174e61c.jpg
file_85---9537c078-844a-4fa6-8fe8-c372823d51d9.jpg
file_86---6922b54d-6a3f-40be-82d4-7d9893062c43.jpg
20260424_001708.jpg
20260424_001759.jpg
20260427_181613.jpg
20260427_184226.jpg
20260428_102635.jpg
20260428_102649.jpg
20260428_102658.jpg
20260428_102721.jpg
`.trim().split("\n");
