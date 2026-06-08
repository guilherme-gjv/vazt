<?php
/**
 * Plugin Name: Custom WPGraphQL ACF
 * Description: Registers custom ACF fields to WPGraphQL.
 * Version: 1.0.0
 * Author: Guilherme GJV
 */

// USERS
add_action(
    'graphql_user_object_mutation_update_additional_data',
    function ($user_id, $input, $mutation_name) {

        if (!isset($input['saveduserid'])) {
            return;
        }

        update_user_meta(
            $user_id,
            'saveduserid',
            sanitize_text_field($input['saveduserid'])
        );
    },
    10,
    3
);

// POSTS
add_action(
    'graphql_post_object_mutation_update_additional_data',
    function ($post_id, $input, $mutation_name) {

        if (isset($input['saveduserid'])) {
            update_post_meta(
                $post_id,
                'saveduserid',
                sanitize_text_field($input['saveduserid'])
            );
        }

        if (!empty($input['featuredImageId'])) {
            set_post_thumbnail(
                $post_id,
                absint($input['featuredImageId'])
            );
        }
    },
    10,
    3
);

// Copia o saveduserid do autor para o post
add_action('save_post', function ($post_id, $post, $update) {

    if (wp_is_post_revision($post_id)) {
        return;
    }

    if (defined('DOING_AUTOSAVE') && DOING_AUTOSAVE) {
        return;
    }

    $existing = get_post_meta(
        $post_id,
        'saveduserid',
        true
    );

    if (!empty($existing)) {
        return;
    }

    $author_id = (int) $post->post_author;

    if (!$author_id) {
        return;
    }

    $saveduserid = get_user_meta(
        $author_id,
        'saveduserid',
        true
    );

    if (empty($saveduserid)) {
        return;
    }

    update_post_meta(
        $post_id,
        'saveduserid',
        sanitize_text_field($saveduserid)
    );

}, 10, 3);

// REGISTRO DOS CAMPOS GRAPHQL
add_action('graphql_register_types', function () {

    // USERS

    register_graphql_field('RegisterUserInput', 'saveduserid', [
        'type'        => 'ID',
        'description' => 'ID salvo do usuário',
    ]);

    register_graphql_field('CreateUserInput', 'saveduserid', [
        'type'        => 'ID',
        'description' => 'ID salvo do usuário',
    ]);

    register_graphql_field('UpdateUserInput', 'saveduserid', [
        'type'        => 'ID',
        'description' => 'ID salvo do usuário',
    ]);

    register_graphql_field('User', 'saveduserid', [
        'type'        => 'ID',
        'description' => 'ID salvo do usuário',
        'resolve'     => function ($user) {
            return get_user_meta(
                $user->userId,
                'saveduserid',
                true
            );
        }
    ]);

    register_graphql_field(
        'RootQueryToUserConnectionWhereArgs',
        'saveduserid',
        [
            'type'        => 'ID',
            'description' => 'Filtra usuários por saveduserid',
        ]
    );

    // POSTS

    register_graphql_field('CreatePostInput', 'saveduserid', [
        'type'        => 'ID',
        'description' => 'ID salvo no post',
    ]);

    register_graphql_field('UpdatePostInput', 'saveduserid', [
        'type'        => 'ID',
        'description' => 'ID salvo no post',
    ]);

    register_graphql_field('Post', 'saveduserid', [
        'type'        => 'ID',
        'description' => 'ID salvo no post',
        'resolve'     => function ($post) {
            return get_post_meta(
                $post->databaseId,
                'saveduserid',
                true
            );
        }
    ]);

    register_graphql_field(
        'RootQueryToPostConnectionWhereArgs',
        'saveduserid',
        [
            'type'        => 'ID',
            'description' => 'Filtra posts por saveduserid',
        ]
    );

    // FEATURED IMAGE

    register_graphql_field('CreatePostInput', 'featuredImageId', [
        'type'        => 'ID',
        'description' => 'ID do attachment da imagem destacada',
    ]);

    register_graphql_field('UpdatePostInput', 'featuredImageId', [
        'type'        => 'ID',
        'description' => 'ID do attachment da imagem destacada',
    ]);

}, 20);

// FILTRO USERS

$user_filter_func = function ($query_args, $source, $args) {

    $saved = $args['where']['saveduserid']
        ?? $args['saveduserid']
        ?? null;

    if (!$saved) {
        return $query_args;
    }

    if (
        !isset($query_args['meta_query']) ||
        !is_array($query_args['meta_query'])
    ) {
        $query_args['meta_query'] = [];
    }

    $query_args['meta_query'][] = [
        'key'     => 'saveduserid',
        'value'   => sanitize_text_field($saved),
        'compare' => '=',
    ];

    return $query_args;
};

add_filter(
    'graphql_user_connection_query_args',
    $user_filter_func,
    10,
    3
);

add_filter(
    'graphql_user_object_connection_query_args',
    $user_filter_func,
    10,
    3
);

// FILTRO POSTS

$post_filter_func = function ($query_args, $source, $args) {

    $saved = $args['where']['saveduserid']
        ?? $args['saveduserid']
        ?? null;

    if (!$saved) {
        return $query_args;
    }

    if (
        !isset($query_args['meta_query']) ||
        !is_array($query_args['meta_query'])
    ) {
        $query_args['meta_query'] = [];
    }

    $query_args['meta_query'][] = [
        'key'     => 'saveduserid',
        'value'   => sanitize_text_field($saved),
        'compare' => '=',
    ];

    return $query_args;
};

add_filter(
    'graphql_post_object_connection_query_args',
    $post_filter_func,
    10,
    3
);

add_filter(
    'graphql_post_connection_query_args',
    $post_filter_func,
    10,
    3
);