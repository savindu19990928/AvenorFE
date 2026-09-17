export interface Director {
  id: string;
  /** Leave empty until the director's name is confirmed. */
  name: string;
  role: string;
  bio: string;
  /** Set once a director photo is uploaded from the admin panel. */
  photo: string | null;
}

/**
 * Director details are placeholders. Each entry needs: full name, designation,
 * a one or two sentence bio and a portrait photo.
 */
export const directors: Director[] = [
{
  id: 'd1',
  name: '',
  role: 'Managing Director',
  bio: 'Leads the overall direction of Avenor Apparel and the growth of our three brands across local and export markets.',
  photo: null
},
{
  id: 'd2',
  name: '',
  role: 'Director — Production',
  bio: 'Oversees manufacturing, materials and the quality standard applied to every garment that leaves our floor.',
  photo: null
},
{
  id: 'd3',
  name: '',
  role: 'Director — Sales & Marketing',
  bio: 'Builds and maintains our partnerships with businesses, organisations, retailers and distributors.',
  photo: null
}];