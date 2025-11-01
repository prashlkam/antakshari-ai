
import { Song } from './types';

export const TURN_TIME_SECONDS = 120; // 2 minutes

export const SONG_DATABASE: Song[] = [
  { title: "Tujhe Dekha Toh Yeh Jaana Sanam", artist: "Lata Mangeshkar, Kumar Sanu", firstLetter: "T", lastLetter: "M", youtubeId: "c_L5I4kQUyE" },
  { title: "Mere Sapno Ki Rani", artist: "Kishore Kumar", firstLetter: "M", lastLetter: "I", youtubeId: "vo1MykK4k8U" },
  { title: "Ishq Bina", artist: "A. R. Rahman", firstLetter: "I", lastLetter: "A", youtubeId: "MLP_Shm62eA" },
  { title: "Ae Dil Hai Mushkil", artist: "Arijit Singh", firstLetter: "A", lastLetter: "L", youtubeId: "6FURuLYrR_Q" },
  { title: "Lag Ja Gale", artist: "Lata Mangeshkar", firstLetter: "L", lastLetter: "E", youtubeId: "TFr6G5zveS8" },
  { title: "Ek Ladki Ko Dekha Toh Aisa Laga", artist: "Kumar Sanu", firstLetter: "E", lastLetter: "A", youtubeId: "szvt1vD0Uug" },
  { title: "Abhi Mujh Mein Kahin", artist: "Sonu Nigam", firstLetter: "A", lastLetter: "N", youtubeId: "oWKgpB2zpgw" },
  { title: "Neele Neele Ambar Par", artist: "Kishore Kumar", firstLetter: "N", lastLetter: "R", youtubeId: "3s_hAN_oWas" },
  { title: "Raabta", artist: "Arijit Singh", firstLetter: "R", lastLetter: "A", youtubeId: "zlt38OOi0_w" },
  { title: "Tum Hi Ho", artist: "Arijit Singh", firstLetter: "T", lastLetter: "O", youtubeId: "Umqb9KENgmk" },
  { title: "O Mere Dil Ke Chain", artist: "Kishore Kumar", firstLetter: "O", lastLetter: "N", youtubeId: "C_pjI_dfKzo" },
  { title: "Chaiyya Chaiyya", artist: "Sukhwinder Singh, Sapna Awasthi", firstLetter: "C", lastLetter: "A", youtubeId: "PQmrmVs10X8" },
  { title: "Ajeeb Dastan Hai Yeh", artist: "Lata Mangeshkar", firstLetter: "A", lastLetter: "H", youtubeId: "Zmdk9umm_Lw" },
  { title: "Humko Humise Chura Lo", artist: "Lata Mangeshkar, Udit Narayan", firstLetter: "H", lastLetter: "O", youtubeId: "zWPsjhBaRb0" },
  { title: "Kal Ho Naa Ho", artist: "Sonu Nigam", firstLetter: "K", lastLetter: "O", youtubeId: "g0eO74DPnH0" },
  { title: "Pehla Nasha", artist: "Udit Narayan, Sadhana Sargam", firstLetter: "P", lastLetter: "A", youtubeId: "bRUzfpgdJ1M" },
  { title: "Aap Ki Nazron Ne Samjha", artist: "Lata Mangeshkar", firstLetter: "A", lastLetter: "A", youtubeId: "wZ_z_jbA1sE" },
  { title: "Kabhi Kabhie Mere Dil Mein", artist: "Mukesh, Lata Mangeshkar", firstLetter: "K", lastLetter: "N", youtubeId: "bKpmgzYk-pE" },
  { title: "Nadaan Parindey", artist: "A. R. Rahman, Mohit Chauhan", firstLetter: "N", lastLetter: "Y", youtubeId: "R5dJo6mWogg" },
  { title: "Yeh Dosti Hum Nahin Todenge", artist: "Kishore Kumar, Manna Dey", firstLetter: "Y", lastLetter: "E", youtubeId: "XaP7-t0sLzI" },
  { title: "Tere Bina Zindagi Se", artist: "Lata Mangeshkar, Kishore Kumar", firstLetter: "T", lastLetter: "E", youtubeId: "8-HnmCvSWbI" },
  { title: "Chura Liya Hai Tumne Jo Dil Ko", artist: "Asha Bhosle, Mohammed Rafi", firstLetter: "C", lastLetter: "O", youtubeId: "w_i_W6l3TSo" },
  { title: "Dil Chahta Hai", artist: "Shankar Mahadevan", firstLetter: "D", lastLetter: "I", youtubeId: "J829iE-D-OI" },
  { title: "In Dino", artist: "Soham Chakraborty", firstLetter: "I", lastLetter: "O", youtubeId: "qIuAFa-S-0c" },
  { title: "O Saathi Re", artist: "Kishore Kumar", firstLetter: "O", lastLetter: "E", youtubeId: "2Ue-2viyL0k" },
  { title: "Gulabi Aankhen", artist: "Mohammed Rafi", firstLetter: "G", lastLetter: "N", youtubeId: "NIow4jH_v5o" },
  { title: "Jeena Jeena", artist: "Atif Aslam", firstLetter: "J", lastLetter: "A", youtubeId: "zF8glpFlTz8" },
  { title: "Agar Tum Saath Ho", artist: "Alka Yagnik, Arijit Singh", firstLetter: "A", lastLetter: "O", youtubeId: "sK7riN_eueo" },
  { title: "Kabira", artist: "Rekha Bhardwaj, Tochi Raina", firstLetter: "K", lastLetter: "A", youtubeId: "jHNNMj5bNQw" },
  { title: "Do Dil Mil Rahe Hain", artist: "Kumar Sanu", firstLetter: "D", lastLetter: "N", youtubeId: "YrYgacA-a-I" },
  { title: "Channa Mereya", artist: "Arijit Singh", firstLetter: "C", lastLetter: "A", youtubeId: "2841_v2Iu5I" },
  { title: "Pardesi Pardesi", artist: "Udit Narayan, Alka Yagnik", firstLetter: "P", lastLetter: "I", youtubeId: "I6og8-u0K-c" },
  { title: "Maa", artist: "Shankar Mahadevan", firstLetter: "M", lastLetter: "A", youtubeId: "OdpMr3daG3c" },
  { title: "Jai Ho", artist: "A. R. Rahman, Sukhwinder Singh", firstLetter: "J", lastLetter: "O", youtubeId: "xwwAVRYDmgQ" },
  { title: "Bole Chudiyan", artist: "Kavita Krishnamurthy, Alka Yagnik, Sonu Nigam, Udit Narayan, Amit Kumar", firstLetter: "B", lastLetter: "N", youtubeId: "IBvg3WeqP1U" },
  { title: "Dil Diyan Gallan", artist: "Atif Aslam", firstLetter: "D", lastLetter: "N", youtubeId: "SAcpESN_Fk4" },
  { title: "Gazab Ka Hai Din", artist: "Alka Yagnik, Udit Narayan", firstLetter: "G", lastLetter: "N", youtubeId: "p554I593aD0" },
  { title: "Hawayein", artist: "Arijit Singh", firstLetter: "H", lastLetter: "N", youtubeId: "29_uSlV7g1E" },
];

export const ALL_LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";