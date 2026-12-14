const PROJECTS = [
  {
    "title": "Oil Cup Assembly — Reverse Engineering",
    "cat": [
      "cad"
    ],
    "label": "SOLIDWORKS / REVERSE ENGINEERING",
    "thumb": "oil-cup-original.jpg",
    "desc": "Recreating a real oil cup assembly as a digital model, from physical inspection to engineering views.",
    "approach": "Inspect the existing assembly, understand its geometry and reproduce its features in CAD.",
    "deliverables": "Original component photographs, measurement references, rotating assembly model and multi-view CAD sheet.",
    "media": [],
    "steps": [
      {
        "title": "01 / Understand the actual component",
        "text": "The oil cup housing includes a mounting base, a visible oil-level indicator and a side connection. The photographs show how the parts fit together.",
        "media": [
          {
            "type": "image",
            "file": "oil-cup-original.jpg",
            "caption": "Actual oil cup assembly on the workbench."
          },
          {
            "type": "image",
            "file": "oil-cup-top-view.jpg",
            "caption": "Alternative view of the housing and oil-level indicator."
          }
        ]
      },
      {
        "title": "02 / Inspect the dimensions",
        "text": "A digital caliper helps establish the physical dimensions needed to recreate the component. The reference dimensions are used to inform the CAD geometry.",
        "media": [
          {
            "type": "image",
            "file": "oil-cup-measurement.jpg",
            "caption": "Physical component and digital caliper."
          }
        ]
      },
      {
        "title": "03 / Recreate the assembly in SolidWorks",
        "text": "The digital assembly makes it possible to inspect the geometry and interfaces from multiple directions.",
        "media": [
          {
            "type": "video",
            "file": "oil-cup-assembly.mp4",
            "poster": "oil-cup-assembly.jpg",
            "caption": "SolidWorks assembly rotation — external and internal views."
          }
        ]
      },
      {
        "title": "04 / Document the engineering views",
        "text": "The multi-view drawing communicates the shape and assembly features using orthographic and isometric views.",
        "media": [
          {
            "type": "image",
            "file": "oil-cup-cad.jpg",
            "caption": "Engineering views extracted from the supplied CAD sheet."
          }
        ]
      }
    ],
    "metrics": [],
    "note": "The supplied evidence shows the reverse-engineering process; no dimensional tolerance verification is claimed."
  },
  {
    "title": "Wheel Hub Design & Structural Analysis",
    "cat": [
      "cad",
      "fea"
    ],
    "label": "SOLIDWORKS / ANSYS / FEA",
    "thumb": "hub-stress-isometric-result.png",
    "desc": "From wheel hub geometry to a structural simulation showing where stress concentrates.",
    "approach": "Build the digital model and review the equivalent von Mises stress distribution in ANSYS.",
    "deliverables": "CAD model, sectional engineering views, stress contours and simulation animations.",
    "media": [],
    "steps": [
      {
        "title": "01 / Develop the 3D model",
        "text": "The wheel hub model captures the central bore, mounting holes and external geometry. The rotating model shows how these features are arranged.",
        "media": [
          {
            "type": "video",
            "file": "hub-cad-rotation.mp4",
            "poster": "hub-cad-rotation.jpg",
            "caption": "SolidWorks wheel hub rotation."
          }
        ]
      },
      {
        "title": "02 / Communicate the geometry",
        "text": "The sectional and multi-view CAD sheet reveals the internal features that are difficult to see from outside.",
        "media": [
          {
            "type": "image",
            "file": "wheel-hub-cad.jpg",
            "caption": "Wheel hub engineering views and section A:A."
          }
        ]
      },
      {
        "title": "03 / Evaluate the structural response",
        "text": "Finite element analysis visualizes how equivalent stress is distributed under the analysed loading condition. The colour scale indicates lower and higher stress regions.",
        "media": [
          {
            "type": "image",
            "file": "hub-stress-isometric-result.png",
            "caption": "Isometric view of the ANSYS equivalent stress result."
          },
          {
            "type": "video",
            "file": "hub-stress-isometric.mp4",
            "poster": "hub-stress-isometric.jpg",
            "caption": "Isometric stress animation."
          },
          {
            "type": "video",
            "file": "hub-stress-side.mp4",
            "poster": "hub-stress-side.jpg",
            "caption": "Side-view stress animation."
          }
        ]
      },
      {
        "title": "04 / Identify stress concentrations",
        "text": "The front and rear views locate the reported peak around the inner circular region. The maximum equivalent von Mises stress is 292.2 MPa for the supplied result.",
        "media": [
          {
            "type": "image",
            "file": "hub-stress-front-result.png",
            "caption": "Front-view stress distribution."
          },
          {
            "type": "image",
            "file": "hub-stress-rear-result.png",
            "caption": "Rear-view stress distribution."
          }
        ]
      }
    ],
    "metrics": [
      {
        "value": "292.2 MPa",
        "label": "Maximum equivalent stress"
      },
      {
        "value": "0.18522 MPa",
        "label": "Minimum equivalent stress"
      }
    ],
    "note": "The stress values are simulation outputs, not a safety certification. Material strength, loading, boundary conditions and mesh convergence are required to establish structural acceptance."
  },
  {
    "title": "Planetary Gear Carrier Casting Simulation",
    "cat": [
      "casting"
    ],
    "label": "ALTAIR INSPIRECAST / PHYSICAL INSPECTION",
    "thumb": "carrier-overall-section.jpg",
    "desc": "Comparing predicted casting porosity with real internal cavities visible in a sectioned planetary gear carrier.",
    "approach": "Use the simulated porosity regions and the actual sectioned part to examine where casting defects may occur.",
    "deliverables": "Porosity screenshots, workshop cut-section photographs and inspection videos.",
    "media": [],
    "steps": [
      {
        "title": "01 / Understand the physical component",
        "text": "The carrier supports the planetary gear arrangement. Sectioning the cast component exposes its interior and thick boss regions for inspection.",
        "media": [
          {
            "type": "image",
            "file": "carrier-overall-section.jpg",
            "caption": "Actual sectioned planetary gear carrier."
          },
          {
            "type": "image",
            "file": "carrier-section-profile.jpg",
            "caption": "Cut-section profile of the actual casting."
          }
        ]
      },
      {
        "title": "02 / Predict internal porosity",
        "text": "Altair InspireCast identifies regions of predicted porosity during solidification. The highlighted regions show where internal voids may occur; the two orientations help locate these regions in the model.",
        "media": [
          {
            "type": "image",
            "file": "carrier-porosity-angle-one.png",
            "caption": "Porosity prediction — first orientation."
          },
          {
            "type": "image",
            "file": "carrier-porosity-angle-two.png",
            "caption": "Porosity prediction — second orientation."
          }
        ]
      },
      {
        "title": "03 / Inspect the actual casting",
        "text": "The cut surfaces reveal visible void-like defects near a thick boss. Inspecting the physical section allows the predicted regions to be compared with observed features.",
        "media": [
          {
            "type": "image",
            "file": "carrier-internal-defect.jpg",
            "caption": "Close-up of the internal boss and exposed cavities."
          },
          {
            "type": "image",
            "file": "carrier-defect-closeup.jpg",
            "caption": "Additional close-up of the visible defect region."
          }
        ]
      },
      {
        "title": "04 / Compare the simulation with workshop evidence",
        "text": "These videos show the physical section and defect region from different viewpoints. They complement the porosity screenshots and help communicate the observed casting issue.",
        "media": [
          {
            "type": "video",
            "file": "carrier-section-inspection.mp4",
            "poster": "carrier-section-inspection.jpg",
            "caption": "Sectioned carrier — profile inspection."
          },
          {
            "type": "video",
            "file": "carrier-defect-inspection.mp4",
            "poster": "carrier-defect-inspection.jpg",
            "caption": "Physical defect inspection at the workshop bench."
          },
          {
            "type": "video",
            "file": "carrier-interior-inspection.mp4",
            "poster": "carrier-interior-inspection.jpg",
            "caption": "Interior inspection of the sectioned casting."
          }
        ]
      }
    ],
    "metrics": [],
    "note": "The images support a qualitative comparison of predicted porosity and observed internal cavities. No quantitative defect reduction or exact simulation-to-measurement agreement is claimed."
  },
  {
    "title": "Wheel Hub Casting Simulation",
    "cat": [
      "casting"
    ],
    "label": "ALTAIR INSPIRECAST / PHYSICAL INSPECTION",
    "thumb": "wheel-hub-real-section.jpg",
    "desc": "A wheel hub casting investigation combining filling and solidification animations with actual cut-section evidence.",
    "approach": "Examine the flow and cooling behaviour, identify potential porosity, and review real casting sections.",
    "deliverables": "Casting simulation animations, porosity prediction and physical inspection photographs.",
    "media": [],
    "steps": [
      {
        "title": "01 / Inspect the actual wheel hub",
        "text": "The cut section exposes the hub wall and changes in section thickness. A close-up shows the region that can be reviewed for internal casting defects.",
        "media": [
          {
            "type": "image",
            "file": "wheel-hub-real-section.jpg",
            "caption": "Actual wheel hub cut section."
          },
          {
            "type": "image",
            "file": "wheel-hub-defect-detail.jpg",
            "caption": "Close-up of the sectioned hub wall and observed defect region."
          }
        ]
      },
      {
        "title": "02 / Evaluate mold filling",
        "text": "The animated results show metal entering the casting through the gating system. The different colour-contour views help visualize filling behaviour and flow patterns.",
        "media": [
          {
            "type": "video",
            "file": "wheel-hub-filling-temperature.mp4",
            "poster": "wheel-hub-filling-temperature.jpg",
            "caption": "Filling contour visualization."
          },
          {
            "type": "video",
            "file": "wheel-hub-filling-flow.mp4",
            "poster": "wheel-hub-filling-flow.jpg",
            "caption": "Additional filling-flow visualization."
          }
        ]
      },
      {
        "title": "03 / Review solidification",
        "text": "As the metal cools, different regions solidify at different times. These views show changes in the remaining highlighted regions of the casting and feeding system.",
        "media": [
          {
            "type": "video",
            "file": "wheel-hub-solidification.mp4",
            "poster": "wheel-hub-solidification.jpg",
            "caption": "Solidification progression."
          },
          {
            "type": "video",
            "file": "wheel-hub-solidification-view.mp4",
            "poster": "wheel-hub-solidification-view.jpg",
            "caption": "Alternate solidification view."
          }
        ]
      },
      {
        "title": "04 / Compare predicted porosity with physical inspection",
        "text": "The predicted porosity result highlights potential defect regions. The actual sectioned casting provides a physical reference for comparison.",
        "media": [
          {
            "type": "image",
            "file": "wheel-hub-porosity.png",
            "caption": "Predicted porosity regions from InspireCast."
          },
          {
            "type": "video",
            "file": "wheel-hub-physical-inspection.mp4",
            "poster": "wheel-hub-physical-inspection.jpg",
            "caption": "Real wheel hub section inspection."
          }
        ]
      },
      {
        "title": "05 / Additional wheel hub simulation study",
        "text": "A further supplied wheel hub simulation sequence shows filling and solidification of a different displayed geometry or configuration. It is shown separately from the physical-defect comparison above.",
        "media": [
          {
            "type": "video",
            "file": "wheel-hub-additional-filling.mp4",
            "poster": "wheel-hub-additional-filling.jpg",
            "caption": "Additional filling contour."
          },
          {
            "type": "video",
            "file": "wheel-hub-additional-flow.mp4",
            "poster": "wheel-hub-additional-flow.jpg",
            "caption": "Additional flow visualization."
          },
          {
            "type": "video",
            "file": "wheel-hub-additional-solidification.mp4",
            "poster": "wheel-hub-additional-solidification.jpg",
            "caption": "Additional solidification sequence."
          }
        ]
      }
    ],
    "metrics": [],
    "note": "The additional three clips are grouped here as supplied. Their geometry differs visually from the main sectioned example; a direct physical match is not asserted. The comparison is qualitative, not a measured validation."
  },
  {
    "title": "Bearing Housing Casting Simulation",
    "cat": [
      "casting"
    ],
    "label": "ALTAIR INSPIRECAST / CASTING SIMULATION",
    "thumb": "housing-filling.jpg",
    "desc": "A casting simulation study of a housing-shaped component, focusing on mold filling and cooling.",
    "approach": "Review the gating and feeding arrangement and the behaviour of the metal through the casting process.",
    "deliverables": "Three original casting animations covering filling, flow and solidification.",
    "media": [],
    "steps": [
      {
        "title": "01 / Understand the casting arrangement",
        "text": "The simulation shows a housing-shaped component connected to a gating and feeding system.",
        "media": [
          {
            "type": "image",
            "file": "housing-filling.jpg",
            "caption": "Casting arrangement and filling contour."
          }
        ]
      },
      {
        "title": "02 / Review mold filling",
        "text": "The animations show the progression of metal into the component through its feeding arrangement.",
        "media": [
          {
            "type": "video",
            "file": "housing-filling.mp4",
            "poster": "housing-filling.jpg",
            "caption": "Filling contour sequence."
          },
          {
            "type": "video",
            "file": "housing-flow.mp4",
            "poster": "housing-flow.jpg",
            "caption": "Flow visualization sequence."
          }
        ]
      },
      {
        "title": "03 / Review solidification",
        "text": "The changing contour regions show the progression of cooling and solidification within the component and feeder.",
        "media": [
          {
            "type": "video",
            "file": "housing-solidification.mp4",
            "poster": "housing-solidification.jpg",
            "caption": "Solidification progression."
          }
        ]
      }
    ],
    "metrics": [],
    "note": "Bearing housing is a descriptive working title based on the displayed geometry. No matching physical inspection photographs or measured defect results were supplied for this project."
  },
  {
    "title": "Heavy-Duty Wheel Hub Casting Simulation",
    "cat": [
      "casting"
    ],
    "label": "ALTAIR INSPIRECAST / CASTING SIMULATION",
    "thumb": "heavy-hub-actual-reverse.jpg",
    "desc": "A real heavy-duty wheel hub, its casting simulations, dimensional inspection and machined surface quality.",
    "approach": "Review the physical geometry and machined features, examine mold filling and solidification using Altair InspireCast, and document dimensional and surface-finish inspection of the actual component.",
    "deliverables": "Five real component and inspection photographs, three InspireCast animations and a documented surface roughness reading.",
    "media": [],
    "steps": [
      {
        "title": "01 / Understand the real component",
        "text": "The heavy-duty wheel hub has a central body, wheel mounting features and machined interfaces. The two workshop photographs show its geometry from opposite orientations before reviewing the casting simulation.",
        "media": [
          {
            "type": "image",
            "file": "heavy-hub-actual-upright.jpg",
            "caption": "Actual heavy-duty wheel hub — upright view."
          },
          {
            "type": "image",
            "file": "heavy-hub-actual-reverse.jpg",
            "caption": "Actual hub — opposite orientation, showing machined features and reinforcing geometry."
          }
        ]
      },
      {
        "title": "02 / Examine the casting system",
        "text": "The simulation model includes the heavy-duty hub geometry and the gating and feeding arrangement.",
        "media": [
          {
            "type": "image",
            "file": "heavy-hub-filling.jpg",
            "caption": "Heavy-duty hub casting contour."
          }
        ]
      },
      {
        "title": "03 / Evaluate filling",
        "text": "The two filling visualizations show the progression of material through the gating system into the hub.",
        "media": [
          {
            "type": "video",
            "file": "heavy-hub-filling.mp4",
            "poster": "heavy-hub-filling.jpg",
            "caption": "Filling contour sequence."
          },
          {
            "type": "video",
            "file": "heavy-hub-flow.mp4",
            "poster": "heavy-hub-flow.jpg",
            "caption": "Flow visualization sequence."
          }
        ]
      },
      {
        "title": "04 / Evaluate solidification",
        "text": "The animation shows how the highlighted regions change as the casting solidifies, helping identify areas that require review.",
        "media": [
          {
            "type": "video",
            "file": "heavy-hub-solidification.mp4",
            "poster": "heavy-hub-solidification.jpg",
            "caption": "Solidification progression."
          }
        ]
      },
      {
        "title": "05 / Inspect the physical dimensions",
        "text": "Digital measuring instruments are used to check the axial geometry and local feature widths of the real hub. These photographs show practical dimensional inspection alongside the simulation work.",
        "media": [
          {
            "type": "image",
            "file": "heavy-hub-height-inspection.jpg",
            "caption": "Digital depth/height measurement at the hub."
          },
          {
            "type": "image",
            "file": "heavy-hub-rib-inspection.jpg",
            "caption": "Digital caliper measuring a local rib feature."
          }
        ]
      },
      {
        "title": "06 / Check machined surface finish",
        "text": "A surface roughness tester displays an arithmetic mean roughness (Ra) of 0.27 µm at the inspected location. This provides a direct measurement of surface finish, complementing the dimensional and casting studies.",
        "media": [
          {
            "type": "image",
            "file": "heavy-hub-surface-roughness.jpg",
            "caption": "Surface roughness tester displaying Ra = 0.27 µm."
          }
        ]
      }
    ],
    "metrics": [
      {
        "value": "0.27 µm",
        "label": "Observed surface roughness (Ra)"
      }
    ],
    "note": "The surface roughness reading is from the photographed measurement location. Acceptance against drawing tolerances and quantified casting defect reduction are not established by the supplied evidence."
  },
  {
    "title": "Net-Zero Energy Village — Pakistan",
    "cat": [
      "energy"
    ],
    "label": "Award-winning final-year research",
    "thumb": "pk-test-cell.jpg",
    "desc": "How can a remote village meet its electricity needs with solar power and batteries? This research reduces building energy demand first, then designs the renewable power system.",
    "approach": "Assess demand, improve the building envelope, validate the thermal model, and size solar PV and batteries.",
    "deliverables": "EnergyPlus simulations, physical test-cell validation and HOMER Pro system optimization across four climates.",
    "metrics": [
      {
        "value": "140+",
        "label": "EnergyPlus simulations"
      },
      {
        "value": "40–45%",
        "label": "Reported overall demand reduction"
      },
      {
        "value": "±1.5 °C",
        "label": "Reported maximum validation deviation"
      },
      {
        "value": "1st",
        "label": "FYP exhibition position"
      }
    ],
    "steps": [
      {
        "title": "1. Start with the electricity demand",
        "text": "The study considered eight houses, a school, a health centre, a mosque and shops. The baseline appliance electricity demand was 52.2 kWh/day. Four climates were considered: Jacobabad, Skardu, Abbottabad and Haripur. The workflow is to reduce demand before sizing the renewable system.",
        "media": [
          {
            "type": "image",
            "file": "pk-research-workflow.png",
            "caption": "Research workflow: load assessment → envelope optimization → validation → PV and battery sizing."
          }
        ]
      },
      {
        "title": "2. Model the conventional building",
        "text": "The original brick-and-concrete building was simulated in EnergyPlus. In hot-arid Jacobabad, simulated indoor temperature reached about 39°C, demonstrating the need to improve the building envelope.",
        "media": [
          {
            "type": "image",
            "file": "pk-envelope-baseline.png",
            "caption": "Conventional wall and roof construction."
          },
          {
            "type": "image",
            "file": "pk-baseline.png",
            "caption": "Baseline indoor and outdoor temperature trends in Jacobabad."
          }
        ]
      },
      {
        "title": "3. Compare insulation materials",
        "text": "Seven materials and five thicknesses were examined across four climates in more than 140 EnergyPlus simulations. PU foam performed best thermally, but Styrofoam offered a more practical balance of performance and local cost.",
        "media": [
          {
            "type": "image",
            "file": "pk-materials.png",
            "caption": "Comparison of simulated indoor temperature across materials and thicknesses."
          },
          {
            "type": "image",
            "file": "pk-envelope-optimized.png",
            "caption": "Improved building envelope with insulation and air space."
          }
        ]
      },
      {
        "title": "4. Compare the improved temperature results",
        "text": "In the Jacobabad 80 mm Styrofoam case, simulated peak indoor temperature fell from 39.0°C to approximately 26.8°C, an improvement of about 12.2°C. The insulation reduced the indoor temperature swing.",
        "media": [
          {
            "type": "image",
            "file": "pk-baseline.png",
            "caption": "Before: conventional envelope."
          },
          {
            "type": "image",
            "file": "pk-optimized.png",
            "caption": "After: selected insulated envelope."
          }
        ]
      },
      {
        "title": "5. Build and monitor a physical test cell",
        "text": "A small experimental structure was built using the envelope concept. Six temperature sensors monitored conditions at 30-minute intervals over approximately six days.",
        "media": [
          {
            "type": "image",
            "file": "pk-test-cell.jpg",
            "caption": "Actual construction, insulation and completed experimental test cell."
          },
          {
            "type": "image",
            "file": "pk-sensors.png",
            "caption": "Recorded temperature monitoring trends."
          }
        ]
      },
      {
        "title": "6. Validate the simulation against measurements",
        "text": "The measured and simulated temperature trends were compared. The research summary reports a maximum simulation–measurement deviation within ±1.5°C for the monitored comparison.",
        "media": [
          {
            "type": "image",
            "file": "pk-validation.png",
            "caption": "Measured versus simulated temperature — experimental validation."
          }
        ]
      },
      {
        "title": "7. Size the solar PV and battery system",
        "text": "The revised demand was used in HOMER Pro to size solar generation and batteries and evaluate lifecycle costs. The modelled PV-battery configuration reached a 100% renewable fraction in all four locations. The reported climate-specific reductions are shown below.",
        "media": []
      }
    ],
    "table": {
      "title": "Climate-specific modelled outcomes",
      "headers": [
        "Climate",
        "Demand reduction",
        "PV capacity reduction",
        "Battery reduction",
        "Net present cost reduction",
        "PV-battery LCOE after"
      ],
      "rows": [
        [
          "Haripur",
          "57.41%",
          "72.08%",
          "41.67%",
          "53.41%",
          "$0.1546/kWh"
        ],
        [
          "Skardu",
          "44.08%",
          "57.79%",
          "16.67%",
          "63.26%",
          "$0.1652/kWh"
        ],
        [
          "Abbottabad",
          "15.50%",
          "2.79%",
          "20.00%",
          "3.53%",
          "$0.1550/kWh"
        ],
        [
          "Jacobabad",
          "73.00%",
          "87.18%",
          "50.00%",
          "72.06%",
          "$0.1642/kWh"
        ]
      ]
    },
    "media": [],
    "note": "The research summary reports overall demand reduction of 40–45%; the climate-specific modelled outcomes vary. The village is a modelled design, not an installed system. Battery cost and residual heating in cold climates remain key challenges."
  },
  {
    "title": "Net-Zero Energy Village — Australia",
    "cat": [
      "energy"
    ],
    "label": "Concept design · Research in progress",
    "thumb": "au-aerial-concept.jpg",
    "desc": "A conceptual remote Australian village designed to investigate energy-efficient buildings and an independent solar-and-battery power system.",
    "approach": "Define the village, select building assemblies, compare two climates, then plan electricity-demand and renewable-system simulations.",
    "deliverables": "Conceptual site plan, building inventory, insulation comparison methodology and preliminary energy-modelling inputs.",
    "metrics": [
      {
        "value": "17",
        "label": "Homes in adopted concept"
      },
      {
        "value": "5.26 ha",
        "label": "Nominal gross site area"
      },
      {
        "value": "2",
        "label": "Australian climate cases"
      },
      {
        "value": "7",
        "label": "Candidate insulation families"
      }
    ],
    "steps": [
      {
        "title": "1. Visualize the village concept",
        "text": "The proposed settlement includes homes, a school, clinic, store, community centre, playground, water supply and a solar PV reserve. The rendering illustrates how these facilities could be arranged in a remote setting.",
        "media": [
          {
            "type": "image",
            "file": "au-aerial-concept.jpg",
            "caption": "Conceptual aerial rendering — not a photograph of a constructed village."
          }
        ]
      },
      {
        "title": "2. Establish the site and building inventory",
        "text": "The adopted research model contains 17 single-storey homes and four community buildings. The nominal site is 820 × 690 ft, approximately 5.26 hectares. Solar and water reserve areas are provisional.",
        "media": [
          {
            "type": "image",
            "file": "au-adopted-plan.jpg",
            "caption": "Adopted conceptual masterplan with nominal dimensions; not a surveyed site plan."
          }
        ]
      },
      {
        "title": "3. Define the conventional and proposed buildings",
        "text": "The current benchmark uses insulated mineral-wool wall and roof assemblies based on a documented Australian reference. Seven insulation families will be compared by changing the insulation material and thickness while maintaining comparable building conditions.",
        "media": [
          {
            "type": "image",
            "file": "au-envelope-rev05.png",
            "caption": "Conventional and proposed roof, wall and floor sections — current research methodology."
          }
        ]
      },
      {
        "title": "4. Compare two different climates",
        "text": "The study compares hot-arid Central Australia with the hot-humid Top End. EnergyPlus will estimate hourly electricity demand, cooling needs and thermal comfort for the same building inventory. Water pumping and street lighting are included in the planned demand profile.",
        "media": []
      },
      {
        "title": "5. Plan the independent power system",
        "text": "The planned HOMER Pro study will evaluate solar panels, batteries and inverter capacity using the hourly demand profiles. The aim is to compare energy performance, reliability and lifecycle costs. Final simulation results are not yet available.",
        "media": []
      }
    ],
    "media": [],
    "note": "This is an ongoing research concept, not an existing settlement or a construction-ready design. No completed energy savings, PV capacity or code compliance are claimed."
  }
];
