import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Http\Controllers\FertilizerPredictionController::index
 * @see app/Http/Controllers/FertilizerPredictionController.php:23
 * @route '/fertilizer-predictions'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/fertilizer-predictions',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\FertilizerPredictionController::index
 * @see app/Http/Controllers/FertilizerPredictionController.php:23
 * @route '/fertilizer-predictions'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\FertilizerPredictionController::index
 * @see app/Http/Controllers/FertilizerPredictionController.php:23
 * @route '/fertilizer-predictions'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\FertilizerPredictionController::index
 * @see app/Http/Controllers/FertilizerPredictionController.php:23
 * @route '/fertilizer-predictions'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\FertilizerPredictionController::index
 * @see app/Http/Controllers/FertilizerPredictionController.php:23
 * @route '/fertilizer-predictions'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\FertilizerPredictionController::index
 * @see app/Http/Controllers/FertilizerPredictionController.php:23
 * @route '/fertilizer-predictions'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\FertilizerPredictionController::index
 * @see app/Http/Controllers/FertilizerPredictionController.php:23
 * @route '/fertilizer-predictions'
 */
        indexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    index.form = indexForm
/**
* @see \App\Http\Controllers\FertilizerPredictionController::show
 * @see app/Http/Controllers/FertilizerPredictionController.php:98
 * @route '/fertilizer-predictions/{fertilizerPrediction}'
 */
export const show = (args: { fertilizerPrediction: string | number | { id: string | number } } | [fertilizerPrediction: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/fertilizer-predictions/{fertilizerPrediction}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\FertilizerPredictionController::show
 * @see app/Http/Controllers/FertilizerPredictionController.php:98
 * @route '/fertilizer-predictions/{fertilizerPrediction}'
 */
show.url = (args: { fertilizerPrediction: string | number | { id: string | number } } | [fertilizerPrediction: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { fertilizerPrediction: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { fertilizerPrediction: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    fertilizerPrediction: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        fertilizerPrediction: typeof args.fertilizerPrediction === 'object'
                ? args.fertilizerPrediction.id
                : args.fertilizerPrediction,
                }

    return show.definition.url
            .replace('{fertilizerPrediction}', parsedArgs.fertilizerPrediction.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\FertilizerPredictionController::show
 * @see app/Http/Controllers/FertilizerPredictionController.php:98
 * @route '/fertilizer-predictions/{fertilizerPrediction}'
 */
show.get = (args: { fertilizerPrediction: string | number | { id: string | number } } | [fertilizerPrediction: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\FertilizerPredictionController::show
 * @see app/Http/Controllers/FertilizerPredictionController.php:98
 * @route '/fertilizer-predictions/{fertilizerPrediction}'
 */
show.head = (args: { fertilizerPrediction: string | number | { id: string | number } } | [fertilizerPrediction: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\FertilizerPredictionController::show
 * @see app/Http/Controllers/FertilizerPredictionController.php:98
 * @route '/fertilizer-predictions/{fertilizerPrediction}'
 */
    const showForm = (args: { fertilizerPrediction: string | number | { id: string | number } } | [fertilizerPrediction: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: show.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\FertilizerPredictionController::show
 * @see app/Http/Controllers/FertilizerPredictionController.php:98
 * @route '/fertilizer-predictions/{fertilizerPrediction}'
 */
        showForm.get = (args: { fertilizerPrediction: string | number | { id: string | number } } | [fertilizerPrediction: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\FertilizerPredictionController::show
 * @see app/Http/Controllers/FertilizerPredictionController.php:98
 * @route '/fertilizer-predictions/{fertilizerPrediction}'
 */
        showForm.head = (args: { fertilizerPrediction: string | number | { id: string | number } } | [fertilizerPrediction: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    show.form = showForm
const fertilizerPredictions = {
    index: Object.assign(index, index),
show: Object.assign(show, show),
}

export default fertilizerPredictions