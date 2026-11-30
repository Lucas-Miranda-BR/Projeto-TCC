<?php

namespace Database\Seeders;

use App\Models\ProcedimentoModel;
use Illuminate\Database\Seeder;

/**
 * Preenche a imagem dos procedimentos que ainda estão sem foto, para o carrossel
 * de Serviços já aparecer com imagens. Não altera a estrutura do banco e não
 * mexe em quem já tem imagem (as fotos enviadas pelo admin são preservadas).
 *
 * As imagens ficam em public/images/procedimentos/.
 * Rode com: php artisan db:seed --class=ProcedimentoImagemSeeder
 */
class ProcedimentoImagemSeeder extends Seeder
{
    /** palavra-chave (sem acento, minúscula) => arquivo */
    private const MAPA = [
        'corte'      => 'corte.jpg',
        'escova'     => 'corte.jpg',
        'penteado'   => 'corte.jpg',
        'franja'     => 'corte.jpg',
        'mecha'      => 'coloracao.jpg',
        'luzes'      => 'coloracao.jpg',
        'colora'     => 'coloracao.jpg',
        'tintura'    => 'coloracao.jpg',
        'tonaliz'    => 'coloracao.jpg',
        'loiro'      => 'coloracao.jpg',
        'cor'        => 'coloracao.jpg',
        'hidrata'    => 'tratamento.jpg',
        'tratamento' => 'tratamento.jpg',
        'progressiva'=> 'tratamento.jpg',
        'cauteriza'  => 'tratamento.jpg',
        'reconstru'  => 'tratamento.jpg',
        'botox'      => 'tratamento.jpg',
        'manicure'   => 'unhas.jpg',
        'pedicure'   => 'unhas.jpg',
        'unha'       => 'unhas.jpg',
        'esmalt'     => 'unhas.jpg',
        'depila'     => 'depilacao.jpg',
        'cera'       => 'depilacao.jpg',
        'sobrancelha'=> 'estetica.jpg',
        'maquiagem'  => 'estetica.jpg',
        'limpeza'    => 'estetica.jpg',
        'estetica'   => 'estetica.jpg',
    ];

    private const PADRAO = 'salao.jpg';

    public function run(): void
    {
        ProcedimentoModel::query()
            ->where(function ($q) {
                $q->whereNull('imagem')->orWhere('imagem', '');
            })
            ->get()
            ->each(function (ProcedimentoModel $p) {
                $p->imagem = $this->escolher($p->nome . ' ' . optional($p->tipos)->nome);
                $p->save();
            });
    }

    private function escolher(string $texto): string
    {
        $t = strtolower(iconv('UTF-8', 'ASCII//TRANSLIT//IGNORE', $texto) ?: $texto);

        foreach (self::MAPA as $palavra => $arquivo) {
            if (str_contains($t, $palavra)) {
                return $arquivo;
            }
        }

        return self::PADRAO;
    }
}
