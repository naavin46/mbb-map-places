const mockPlacesData = {
  placeAutocomplete: {
    suggestions: [
      {
        placePrediction: {
          place: 'places/ChIJdd4hrwug2EcRmSRDtndbQoU',
          placeId: 'ChIJdd4hrwug2EcRmSRDtndbQoU',
          text: {
            text: 'London, United Kingdom',
          },
          structuredFormat: {
            mainText: {
              text: 'London',
              matches: [{startOffset: 0, endOffset: 3}],
            },
            secondaryText: {
              text: 'United Kingdom',
            },
          },
          types: ['locality', 'political', 'geocode'],
        },
      },
      {
        placePrediction: {
          place: 'places/ChIJD7fiBh9u5kcRYJSMaMOCCwQ',
          placeId: 'ChIJD7fiBh9u5kcRYJSMaMOCCwQ',
          text: {
            text: 'Paris, France',
          },
          structuredFormat: {
            mainText: {
              text: 'Paris',
            },
            secondaryText: {
              text: 'France',
            },
          },
          types: ['locality', 'political', 'geocode'],
        },
      },
      {
        placePrediction: {
          place: 'places/ChIJAVkDPzdOqEcRcDteW0YgI-o',
          placeId: 'ChIJAVkDPzdOqEcRcDteW0YgI-o',
          text: {
            text: 'Berlin, Germany',
          },
          structuredFormat: {
            mainText: {
              text: 'Berlin',
            },
            secondaryText: {
              text: 'Germany',
            },
          },
          types: ['locality', 'political', 'geocode'],
        },
      },
      {
        placePrediction: {
          place: 'places/ChIJzbK8vXDJPJERB5a3-4aLy9M',
          placeId: 'ChIJzbK8vXDJPJERB5a3-4aLy9M',
          text: {
            text: 'Madrid, Spain',
          },
          structuredFormat: {
            mainText: {
              text: 'Madrid',
            },
            secondaryText: {
              text: 'Spain',
            },
          },
          types: ['locality', 'political', 'geocode'],
        },
      },
      {
        placePrediction: {
          place: 'places/ChIJVXealLU_xkcRja_At0z9AGY',
          placeId: 'ChIJVXealLU_xkcRja_At0z9AGY',
          text: {
            text: 'Rome, Italy',
          },
          structuredFormat: {
            mainText: {
              text: 'Rome',
            },
            secondaryText: {
              text: 'Italy',
            },
          },
          types: ['locality', 'political', 'geocode'],
        },
      },
      {
        placePrediction: {
          place: 'places/ChIJ0WGkg4FE2kAR9L2H2k2I9s0',
          placeId: 'ChIJ0WGkg4FE2kAR9L2H2k2I9s0',
          text: {
            text: 'Amsterdam, Netherlands',
          },
          structuredFormat: {
            mainText: {
              text: 'Amsterdam',
            },
            secondaryText: {
              text: 'Netherlands',
            },
          },
          types: ['locality', 'political', 'geocode'],
        },
      },
      {
        placePrediction: {
          place: 'places/ChIJBUvaSpEqz0ARpt5lJ0eW2oY',
          placeId: 'ChIJBUvaSpEqz0ARpt5lJ0eW2oY',
          text: {
            text: 'Vienna, Austria',
          },
          structuredFormat: {
            mainText: {
              text: 'Vienna',
            },
            secondaryText: {
              text: 'Austria',
            },
          },
          types: ['locality', 'political', 'geocode'],
        },
      },
      {
        placePrediction: {
          place: 'places/ChIJhZ9DEGW4x0cR4l4W7WzxIqQ',
          placeId: 'ChIJhZ9DEGW4x0cR4l4W7WzxIqQ',
          text: {
            text: 'Prague, Czechia',
          },
          structuredFormat: {
            mainText: {
              text: 'Prague',
            },
            secondaryText: {
              text: 'Czechia',
            },
          },
          types: ['locality', 'political', 'geocode'],
        },
      },
      {
        placePrediction: {
          place: 'places/ChIJ2WrMN9MDDDkRpY12Sa7hiA0',
          placeId: 'ChIJ2WrMN9MDDDkRpY12Sa7hiA0',
          text: {
            text: 'New York, NY, USA',
          },
          structuredFormat: {
            mainText: {
              text: 'New York',
            },
            secondaryText: {
              text: 'NY, USA',
            },
          },
          types: ['locality', 'political', 'geocode'],
        },
      },
      {
        placePrediction: {
          place: 'places/ChIJIQBpAG2ahYAR_6128GcTUEo',
          placeId: 'ChIJIQBpAG2ahYAR_6128GcTUEo',
          text: {
            text: 'San Francisco, CA, USA',
          },
          structuredFormat: {
            mainText: {
              text: 'San Francisco',
            },
            secondaryText: {
              text: 'CA, USA',
            },
          },
          types: ['locality', 'political', 'geocode'],
        },
      },
      {
        placePrediction: {
          place: 'places/ChIJE9on3F3HwoAR9AhGJW_fL-I',
          placeId: 'ChIJE9on3F3HwoAR9AhGJW_fL-I',
          text: {
            text: 'Los Angeles, CA, USA',
          },
          structuredFormat: {
            mainText: {
              text: 'Los Angeles',
            },
            secondaryText: {
              text: 'CA, USA',
            },
          },
          types: ['locality', 'political', 'geocode'],
        },
      },
      {
        placePrediction: {
          place: 'places/ChIJ-bDD5__lhVQRuvNfbGh4QpQ',
          placeId: 'ChIJ-bDD5__lhVQRuvNfbGh4QpQ',
          text: {
            text: 'Seattle, WA, USA',
          },
          structuredFormat: {
            mainText: {
              text: 'Seattle',
            },
            secondaryText: {
              text: 'WA, USA',
            },
          },
          types: ['locality', 'political', 'geocode'],
        },
      },
      {
        placePrediction: {
          place: 'places/ChIJN1t_tDeuEmsRUsoyG83frY4',
          placeId: 'ChIJN1t_tDeuEmsRUsoyG83frY4',
          text: {
            text: 'Sydney, NSW, Australia',
          },
          structuredFormat: {
            mainText: {
              text: 'Sydney',
            },
            secondaryText: {
              text: 'NSW, Australia',
            },
          },
          types: ['locality', 'political', 'geocode'],
        },
      },
      {
        placePrediction: {
          place: 'places/ChIJ90260rVvXWARz8Kq96f9J2c',
          placeId: 'ChIJ90260rVvXWARz8Kq96f9J2c',
          text: {
            text: 'Tokyo, Japan',
          },
          structuredFormat: {
            mainText: {
              text: 'Tokyo',
            },
            secondaryText: {
              text: 'Japan',
            },
          },
          types: ['locality', 'political', 'geocode'],
        },
      },
      {
        placePrediction: {
          place: 'places/ChIJwULG5WSOUDERbzafNHyqHZU',
          placeId: 'ChIJwULG5WSOUDERbzafNHyqHZU',
          text: {
            text: 'Singapore',
          },
          structuredFormat: {
            mainText: {
              text: 'Singapore',
            },
            secondaryText: {
              text: '',
            },
          },
          types: ['locality', 'political', 'geocode'],
        },
      },
    ],
  },
};

const transform = ({placePrediction}) => ({
  place_id: placePrediction.placeId,
  description: placePrediction.text.text,
  main_text: placePrediction.structuredFormat.mainText.text,
  secondary_text: placePrediction.structuredFormat.secondaryText.text,
  matched_substrings: placePrediction.structuredFormat.mainText.matches || [],
});

export const getPlacesAutocomplete = input => {
  if (!input || !input.trim()) {
    return [];
  }

  const query = input.toLowerCase().trim();

  return mockPlacesData.placeAutocomplete.suggestions
    .filter(({placePrediction}) =>
      placePrediction.text.text.toLowerCase().includes(query),
    )
    .map(transform);
};
