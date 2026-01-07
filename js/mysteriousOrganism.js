// Returns a random DNA base
const returnRandBase = () => {
  const dnaBases = ['A', 'T', 'C', 'G']
  return dnaBases[Math.floor(Math.random() * 4)] 
}

// Returns a random single strand of DNA containing 15 bases
const mockUpStrand = () => {
  const newStrand = []
  for (let i = 0; i < 15; i++) {
    newStrand.push(returnRandBase())
  }
  return newStrand
}

function pAequorFactory(num, arr) { 
  return { 
    specimenNum: num, 
    dna: arr,
    mutate() {
      const randNum = Math.floor(Math.random() * this.dna.length)
      const base = this.dna[randNum];
      let randBase = '';

      do {
        randBase = returnRandBase();
      } while (randBase === base);

      console.log(`Changed ${base}: index ${randNum} with ${randBase}`)

      this.dna[randNum] = randBase;
      return this.dna;
    },

    compareDNA(obj, mode) {
      let count = 0;
      let similar = 0
      obj.dna.forEach(val => {
        if (val === this.dna[count]) similar++;
        count++
      })
      if (mode === 'statement') {
        return `Specimen #${this.specimenNum} and specimen #${obj.specimenNum} have ${
        Math.floor((similar / obj.dna.length) * 100)}% DNA in common.`
      }
      return Math.floor((similar / obj.dna.length) * 100)
    },

    willLikelySurvive() {
      let similar = 0;
      this.dna.forEach(val => {
        if (val === 'C' || val === 'G') similar++
      })
      return (similar / this.dna.length) >= 0.6;
    },

    complementStrand() {
      let complement = {
        'A': 'T',
        'T': 'A',
        'C': 'G',
        'G': 'C'
      }

      return this.dna.map(val => val = complement[`${val}`])
    }
  }
}

const mob1 = pAequorFactory(2273, mockUpStrand());
const mob2 = pAequorFactory(4457, mockUpStrand());

// console.log(mob1.compareDNA(mob1))
// console.log(mob1.compareDNA(mob2))

// console.log(mob2.willLikelySurvive());

// console.log(mob1.complementStrand());

function createPAequors(num, canSurvive) {
  if (typeof num !== 'number') return 'Please enter a number';
  let pAequorList = [];
  let pAequor;
  let id = 1;

  do {
    pAequor = pAequorFactory(id, mockUpStrand())
    if (pAequor.willLikelySurvive() === canSurvive && pAequorList.every(obj => {
      return obj.compareDNA(pAequor) !== 100
    }))  pAequorList.push(pAequor)
    id++;
  } while (pAequorList.length < num )

  return pAequorList;
}


// const list = createPAequors(5, true);
