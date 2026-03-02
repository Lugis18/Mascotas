const PetsController = {};
const API_URL = '/data/pets.json';

PetsController.findall = async () => {
  try {
    const res = await fetch(API_URL, {
      method: 'GET',
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      }
    });
    if (!res.ok) throw new Error('Error al cargar pets.json');
    return await res.json();
  } catch (err) {
    console.error(err);
    return []; // siempre devolver arreglo para evitar undefined
  }
};

export default PetsController;
