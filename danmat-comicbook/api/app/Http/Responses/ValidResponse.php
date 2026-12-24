<?php

namespace App\Http\Responses;

use Illuminate\Http\Response as HttpResponse;
use Illuminate\Contracts\Support\Responsable;

/**
 * Valid Response. Returns data along any of the 200s HTTP statuses code
 */
class ValidResponse implements Responsable
{
    protected $data;
    protected $status;
    protected $headers;

    /**
     * @param string[] $data
     * @param int $status
     * @param string[] $headers
     */
    public function __construct(array $data, int $status = 200, array $headers = [])
    {
        $this->data = $data;
        $this->status = $status;
        $this->headers = $headers;
    }

    /**
     * @inheritDoc
     */
    public function toResponse($request)
    {
        //dd([$this->data]);
        return new HttpResponse(json_encode([$this->data][0]), $this->status, $this->headers);
    }
}
