import sys
import time

def jalanin_lirik():
    lirik = [
            ("sampai ku temukan caraku", 0.08),
            ("untuk lupakanmu", 0.08),
            ("pergi dan hidup mati rasa", 0.08),
            ("pastikan aku untuk menunggumu", 0.07),
            ("sampai pada palung kecewa", 0.09),
            ("bila pada akhirnya ", 0.08),
            ("kita menjadi asing ", 0.08),
            ("pada kata bahagia", 0.10),
            ("sialnya,sayangnya,sialnya aku akan tetap percaya", 0.08),
            ("suatu...", 0.12),
            ("kala nanti.......", 0.12),
        ]
    

    delay = [0.2, 0.1, 0.6, 0.1, 0.7, 0.1, 0.1, 0.9, 0.9, 0.4, 2]

    print("\n== BAHAGIA LAGI - PICHE KOTA ==")

    for i, (baris_lagu, delay_karakter) in enumerate(lirik):
        for karakter in baris_lagu:
            print(karakter, end='')
            sys.stdout.flush()
            time.sleep(delay_karakter)
        print()
        time.sleep(delay[i])

    print('')
    print("// Code by Kamu")


if __name__ == "__main__":
    jalanin_lirik()