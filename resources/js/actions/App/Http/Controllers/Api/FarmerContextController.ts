import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Api\FarmerContextController::__invoke
 * @see app/Http/Controllers/Api/FarmerContextController.php:12
 * @route '/api/v1/farmer/context'
 */
const FarmerContextController = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: FarmerContextController.url(options),
    method: 'get',
})

FarmerContextController.definition = {
    methods: ["get","head"],
    url: '/api/v1/farmer/context',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\FarmerContextController::__invoke
 * @see app/Http/Controllers/Api/FarmerContextController.php:12
 * @route '/api/v1/farmer/context'
 */
FarmerContextController.url = (options?: RouteQueryOptions) => {
    return FarmerContextController.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\FarmerContextController::__invoke
 * @see app/Http/Controllers/Api/FarmerContextController.php:12
 * @route '/api/v1/farmer/context'
 */
FarmerContextController.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: FarmerContextController.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Api\FarmerContextController::__invoke
 * @see app/Http/Controllers/Api/FarmerContextController.php:12
 * @route '/api/v1/farmer/context'
 */
FarmerContextController.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: FarmerContextController.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Api\FarmerContextController::__invoke
 * @see app/Http/Controllers/Api/FarmerContextController.php:12
 * @route '/api/v1/farmer/context'
 */
    const FarmerContextControllerForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: FarmerContextController.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Api\FarmerContextController::__invoke
 * @see app/Http/Controllers/Api/FarmerContextController.php:12
 * @route '/api/v1/farmer/context'
 */
        FarmerContextControllerForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: FarmerContextController.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Api\FarmerContextController::__invoke
 * @see app/Http/Controllers/Api/FarmerContextController.php:12
 * @route '/api/v1/farmer/context'
 */
        FarmerContextControllerForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: FarmerContextController.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    FarmerContextController.form = FarmerContextControllerForm
export default FarmerContextController